import ctranslate2, transformers, sys, json, time
tok=transformers.AutoTokenizer.from_pretrained('Helsinki-NLP/opus-mt-en-fr')
tr=ctranslate2.Translator('ct2-enfr-f32',device='cpu',inter_threads=4,intra_threads=2)
def mt(xs,beam=2,bs=64):
    toks=[tok.convert_ids_to_tokens(tok.encode(x)) for x in xs]
    res=tr.translate_batch(toks,beam_size=beam,max_batch_size=bs,max_decoding_length=40)
    return [tok.convert_tokens_to_string(r.hypotheses[0]) for r in res]
if __name__=='__main__':
    xs=["let them swarm","may they swarm","let it fly","may it fly","let there be light","and he said","he said","in [the] beginning","[the] house of","<the> swarming thing","year","cubit","[is] good","<to> saying","<obj.> them","which","to","for","on","all","not","Yahweh","the king","he makes lie down me","I shall lack","beside waters of","rest","Word","the Word","was","with","God","through Him","came into being","nothing","has come into being","life","the light","of men","darkness","shines","overcame"]*50
    t=time.time(); o=mt(xs); print(len(xs)/(time.time()-t),'per s')
    for a,b in list(zip(xs,o))[:42]: print(a,'=>',b)
