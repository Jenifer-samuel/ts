#!/usr/bin/env python3
import json
import re
import sys

import spacy

nlp = spacy.load('en_core_web_sm')


def main():
    text = sys.argv[1] if len(sys.argv) > 1 else ''
    doc = nlp(text)

    people = sorted({ent.text.strip() for ent in doc.ents if ent.label_ == 'PERSON'})
    places = sorted({ent.text.strip() for ent in doc.ents if ent.label_ in {'GPE', 'LOC', 'FAC'}})
    dates = sorted({ent.text.strip() for ent in doc.ents if ent.label_ == 'DATE' or re.search(r'\b\d{4}\b', ent.text)})

    print(json.dumps({'people': people, 'places': places, 'dates': dates}))


if __name__ == '__main__':
    main()
