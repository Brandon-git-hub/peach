import hashlib
import unittest
from unittest import mock

from peach import seed_catalog
from peach.seed_claims import Claim, public_url


def name_claim(name='测试译名', source='user:public-name', url='https://example.com/performer/1'):
    return Claim(subject='performer:example:actress:1', field='chinese-name', value=name,
                 original='テスト', language='zh-CN', origin='manual', source=source, evidence_url=url,
                 refs=[{'provider': 'example', 'kind': 'actress', 'id': '1'}])


class SeedCatalogTests(unittest.TestCase):
    def test_names_need_public_identity_and_cannot_publish_private_urls(self):
        for patch in ({'refs': []}, {'value': 'テスト'}, {'evidence_url': 'https://localhost/profile'},
                      {'evidence_url': 'https://example.com/profile?token=private'}, {'value': r'C:\private\name'}):
            with self.subTest(patch=patch), self.assertRaises(ValueError):
                Claim.model_validate({**name_claim().model_dump(), **patch})
        self.assertEqual(public_url('https://example.com/profile?id=abc'), 'https://example.com/profile?id=abc')

    def test_crop_matches_exact_bytes_and_does_not_reuse_another_image(self):
        body = b'synthetic cached image'
        claim = Claim(subject='TEST-001', field='cover-crop', origin='manual', source='user:crop', value={
            'image_sha256': hashlib.sha256(body).hexdigest(), 'width': 100, 'height': 80, 'box': (50, 0, 100, 80)})
        fact = seed_catalog.Fact(claim=claim, reason='Verified front panel', evidence_url='https://example.com/cover', preferred=True)
        with mock.patch.object(seed_catalog, 'indexes', return_value=({}, {'TEST-001': [fact]}, {})):
            self.assertIsNone(seed_catalog.crop('TEST-001', b'other image', (100, 80)))
            self.assertIsNone(seed_catalog.crop('TEST-001', body, (200, 160)))
            record = seed_catalog.crop('TEST-001', body, (100, 80))
        self.assertEqual(record['box']['x0'], 50)
        self.assertEqual(record['source'], 'auto:public-seed')

    def test_published_mapping_preserves_a_custom_name_and_raw_japanese(self):
        from peach.performer_name_display import writing
        page = {'name': 'テスト', 'aliases': [], 'seed_writings': {('测试译名', 'テスト'): 'https://example.com/name'},
                'seed_evidence': {('测试译名', 'テスト'): 'https://example.com/name'}}
        self.assertEqual(writing('テスト', page, '')['zh_cn'], '测试译名')
        self.assertEqual(writing('テスト', page, '')['ja'], 'テスト')
        self.assertEqual(writing('我的昵称', page, '')['zh_cn'], '我的昵称')

    def test_local_tag_decision_overrides_a_published_mapping(self):
        from peach.genre_taxonomy import resolve_genre, normalise_genre
        raw = 'example genre'
        with mock.patch.object(seed_catalog, 'indexes', return_value=({}, {}, {normalise_genre(raw): '巨乳'})):
            self.assertEqual(resolve_genre(raw), '巨乳')
            self.assertIsNone(resolve_genre(raw, {normalise_genre(raw): None}))

if __name__ == '__main__':
    unittest.main()
