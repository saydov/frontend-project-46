# Вычислитель отличий (gendiff)

[![CI](https://github.com/saydov/frontend-project-46/actions/workflows/ci.yml/badge.svg)](https://github.com/saydov/frontend-project-46/actions/workflows/ci.yml)

Утилита командной строки и библиотека: сравнивает два конфигурационных файла и показывает разницу.
Поддерживает JSON и YAML (`.yml`, `.yaml`), вложенные структуры и три формата вывода: `stylish`, `plain`, `json`.
Учебный проект Хекслета.

## Требования

Node.js 22.12 или новее.

## Установка

```sh
git clone https://github.com/saydov/frontend-project-46.git gendiff
cd gendiff
make install
npm link
```

## Использование

```
Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format [type]  output format (default: "stylish")
  -h, --help           display help for command
```

Пути к файлам — относительные или абсолютные, форматы входных файлов можно смешивать.

### stylish (по умолчанию)

```
$ gendiff __fixtures__/file1.json __fixtures__/file2.yml
{
    common: {
      + follow: false
        setting1: Value 1
      - setting2: 200
      - setting3: true
      + setting3: null
      + setting4: blah blah
      + setting5: {
            key5: value5
        }
        setting6: {
            doge: {
              - wow: 
              + wow: so much
            }
            key: value
          + ops: vops
        }
    }
    group1: {
      - baz: bas
      + baz: bars
        foo: bar
      - nest: {
            key: value
        }
      + nest: str
    }
  - group2: {
        abc: 12345
        deep: {
            id: 45
        }
    }
  + group3: {
        deep: {
            id: {
                number: 45
            }
        }
        fee: 100500
    }
}
```

### plain

```
$ gendiff --format plain __fixtures__/file1.json __fixtures__/file2.yml
Property 'common.follow' was added with value: false
Property 'common.setting2' was removed
Property 'common.setting3' was updated. From true to null
Property 'common.setting4' was added with value: 'blah blah'
Property 'common.setting5' was added with value: [complex value]
Property 'common.setting6.doge.wow' was updated. From '' to 'so much'
Property 'common.setting6.ops' was added with value: 'vops'
Property 'group1.baz' was updated. From 'bas' to 'bars'
Property 'group1.nest' was updated. From [complex value] to 'str'
Property 'group2' was removed
Property 'group3' was added with value: [complex value]
```

### json

Выводит внутреннее дерево различий. Начало вывода:

```
$ gendiff --format json __fixtures__/file1.json __fixtures__/file2.yml
[
  {
    "key": "common",
    "type": "nested",
    "children": [
      {
        "key": "follow",
        "type": "added",
        "value": false
      },
      {
        "key": "setting1",
        "type": "unchanged",
        "value": "Value 1"
      },
      {
        "key": "setting2",
        "type": "removed",
        "value": 200
      },
      {
        "key": "setting3",
  ...
```

### Как библиотека

```js
import genDiff from '@hexlet/code';

console.log(genDiff('file1.json', 'file2.yml', 'plain'));
```

## Разработка

```sh
make lint            # ESLint
make test            # тесты Jest
make test-coverage   # тесты с покрытием
```

## Осталось после публикации репозитория

- Добавить `.github/workflows/hexlet-check.yml` — файл генерируется на Хекслете под аккаунт студента.
- Заменить плейсхолдеры бейджей реальными.
