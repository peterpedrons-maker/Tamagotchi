import re
def br(t):
    """spells ti/di/-te/-de the way they are said in most of Brazil, or the model gives them a foreign ring"""
    f=lambda a,b: (lambda m: b if m[0][0].islower() else b.capitalize())
    t=re.sub(r'\b([Dd])e\b',lambda m:('dji' if m[1]=='d' else 'Dji'),t); t=re.sub(r'\b([Tt])e\b',lambda m:('tchi' if m[1]=='t' else 'Tchi'),t)
    t=re.sub(r'(?<=\w)t(es?)\b',lambda m:'tchi'+m[1][1:],t); t=re.sub(r'(?<=\w)d(es?)\b',lambda m:'dji'+m[1][1:],t)
    t=re.sub(r't(?=[iíIÍ])','tch',t); t=re.sub(r'T(?=[iíIÍ])','Tch',t); t=re.sub(r'd(?=[iíIÍ])','dj',t); return re.sub(r'D(?=[iíIÍ])','Dj',t)
if __name__=='__main__': print(br('Boa noite, detetive. De onde o senhor tirou isso? Eu disse a verdade, de repente. Diamantes, tio Tito, quinta-feira de tarde, pedi, até, você, saúde! Te digo: idade, íntimo.'))
