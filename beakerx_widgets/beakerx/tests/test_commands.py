import io
import unittest
from unittest.mock import patch

from beakerx.commands import parse_widgets


class TestCommands(unittest.TestCase):
    def test_no_command_prints_help(self):
        with patch('sys.argv', ['beakerx']), patch('sys.stdout', new_callable=io.StringIO) as stdout:
            parse_widgets()

        self.assertIn('install', stdout.getvalue())
        self.assertIn('bkr2ipynb', stdout.getvalue())

    def test_install_still_dispatches(self):
        with patch('sys.argv', ['beakerx', 'install', '--prefix', 'my-env']), patch('beakerx.commands.install') as install:
            parse_widgets()

        install.assert_called_once()
        self.assertEqual(install.call_args[0][0].prefix, 'my-env')
