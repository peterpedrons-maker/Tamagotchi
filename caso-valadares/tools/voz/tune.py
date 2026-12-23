import sys,json,numpy as np,soundfile as sf
def tune(a,SR):
    w,h,o=int(.04*SR),int(.02*SR),[]
    for i in range(0,len(a)-w,h):
        x=a[i:i+w]*np.hanning(w)
        if np.sqrt((x**2).mean())<.012: continue
        r=np.fft.irfft(np.abs(np.fft.rfft(x,2*w))**2); lo,hi=int(SR/420),int(SR/65); k=lo+int(np.argmax(r[lo:hi]))
        if r[k]>.45*r[0]: o.append(12*np.log2(SR/k/100))
    return np.array(o)
