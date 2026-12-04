def printstats(lines):
    palautettava = ""
    for line in lines:
        if line == lines[0]:
            palautettava += f'<li>{line}</li>'
        else:
            palautettava += f'<li>Sinulla on {line} elämää</li>'
    return palautettava