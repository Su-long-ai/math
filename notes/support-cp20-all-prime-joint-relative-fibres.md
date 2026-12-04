# All-good-prime bound for the true joint CP20 relative fibres

**Proved with the same original literal joint labels and reciprocal-row weights.** On a genuine root-private \(K\)-book at any sufficiently large good prime, the companion-refined two-port relative bins obey \(M_{H,V}\ll K^3G^{-8}\). The original unrefined joint fourth moment is therefore \(O(K^7G^{-16})\), with the same common additive and multiplicative mode. This removes the inert-prime qualification of [the earlier joint CP20 estimate](support-cp20-recut-relative-book.md), not a normalization loss in the main scalar argument.

Let \(q\) be the native prime, \(f(X)=X^3+\kappa X\) in the native chart, and keep the literal source chord \(c=(x,y)\), \(j=x-y\), \(G=f(x)-f(y)\); for the target \(d=(a,b)\) let \(r=a-b,\ D=f(a)-f(b)\). With \(Q(z,w)=z^2+zw+w^2+\kappa\), the unchanged one-port phases are
\[
 \zeta(c,d)=\frac{r(G-D)}{j-r},\qquad
 \theta(c,d)=\frac jG\frac{[f(a)-f(x)] [Q(a,b)-(G/j^2)r]}
                                      {(a-x)Q(b,y)-(b-y)Q(a,x)} .
\tag{1}
\]
All book roots are genuinely native isolated in raw and score coordinates, and centre critical roots and all exact live holes are handled as in the original phase. We prove that at either port, for all but \(O(K)\) ordered pairs of actual source centres, every prescribed joint relative fibre has absolute bounded cardinality on the actual target chord dictionary.

## 1. Different source gaps: two primitive branches, or a small split exception

Fix \(c,c'\) with \(j\ne j'\). Specifying \(h=\zeta(c,d)-\zeta(c',d)\) gives
\[
 D=\frac{G(j'-r)-G'(j-r)-h(j-r)(j'-r)/r}{j'-j}
   =A+Br+C/r .
\tag{2}
\]
At fixed nonzero \(r\) the head is bounded by the true quadratic cofactor equation. Any positive-dimensional joint fibre consequently projects nonconstantly to \(r\).

At every pole of \(r\) on such a component's normalization, \(D/r\) stays bounded, so \(b=\rho a+O(a^{-1})\) for a primitive cube root \(\rho\) of unity. This follows by substituting \(b=\rho a+\epsilon\) in \(Q(a,b)\): \(1+\rho+\rho^2=0\) and the remaining linear term is \((1+2\rho)a\epsilon\) with nonzero coefficient. The denominator in (1) has cubic leading coefficient \(\rho(\rho-1)\) in \(a\). Since \(Q(a,b)\) stays bounded, \(\theta_c\sim-r/[j\rho(\rho-1)]\). A constant relative ratio must therefore be \(j'/j\).

If \(h\ne0\), then \(C\ne0\) and \(D/r\) has a pole at \(r=0\). If \(h=0\) and \(G/j\ne G'/j'\), it again has a pole there, now because \(A\ne0\). On either branch at a zero of \(r\) we have parallel large \(a,b\) with \(b=a-r\), and the denominator in (1) has leading quadratic coefficient \(-2j-r\to-2j\) in \(a\). The other leading coefficients give
\(\theta_c\sim-3a^3/(2G)\). Thus the same constant ratio must equal \(G'/G\). Consequently any positive-dimensional joint fibre must have
\[
           G/j=G'/j'=C_0\ne0,\qquad \theta_c/\theta_{c'}=j'/j.
\tag{3}
\]
If \(h=0\) with \(A=0\) the cofactor equality already holds. No branch field assumption entered.

On (3), set \(m=(b-y)/(a-x)\). Rewrite (1) as
\[
 \theta_c=\frac{r}{C_0}
        \frac{Q(a,x)}{Q(b,y)-m Q(a,x)}\left(D/r^2-C_0/j\right).
\]
At the primitive \(\rho\) branch, \(m=\rho+(\rho x-y)/a+O(a^{-2})\). The denominator on the middle fraction has quadratic coefficient \(\rho(\rho-1)\) and linear coefficient \((\rho+1)y-2\rho x\) in \(a\). Its numerator has relative \(1/a\) coefficient \(x\). Use \(1/a=(1-\rho)/r+O(r^{-3})\) and \(D/r^2=B/r+O(r^{-2})\). In the normalized ratio \((j/j')\theta_c/\theta_{c'}\), the resulting \(1/r\) coefficient is exactly
\[
          -\Delta x-\rho(\Delta x+\Delta y)
                           + B(j'-j)/C_0,
       \qquad \Delta x=x-x',\quad\Delta y=y-y'.
\tag{4}
\]

The complete additive curve on the open \(r\ne0\) is the quadratic cover
\[
              3(2a-r)^2= -r^2+4(B-\kappa)+4A/r+4C/r^2 .
\tag{5}
\]
If it is geometrically integral, its one normalization contains **both** primitive branches at infinity, even at a split native prime. Constancy forces (4) to vanish at \(\rho\) and at \(\rho^2\), whence \(\Delta x+\Delta y=0\). With the same midpoint, equality of \(3(x+y)^2/4+j^2/4+\kappa=Q(x,y)=C_0\) forces \(j'^2=j^2\). Since \(j\ne j'\), this would be the reversed source pair, impossible for two different root-private centres.

If (5) is geometrically reducible, its Laurent right side divided by three is a square. A square root can only be \(u r+v+w/r\); its nonzero \(r\)-coefficient parameter \(u\) has \(u^2=-1/3\), and the missing \(r\) term forces \(v=0\). Therefore \(A=0\) and \(C=-(B-\kappa)^2\). On (3), \(A=h(j+j')/(j'-j)\). When \(h\ne0\) this forces \(j'=-j\); for fixed \(c\), the given gap and cofactor \(C_0\) determine at most two real source heads. These exceptional pairs can be charged with all their true outer leaves. When \(h=0\), \(A=C=0\), \(B=C_0\), so reducibility forces \(C_0=\kappa\). The two target components are the two fixed primitive lines \(b=\rho a\). If they do not descend they have \(O(1)\) native points. On each descended line, the [all-prime genuine proportionality theorem](https://github.com/Su-long-ai/math/blob/251b819008edac6660b7e1083a46142c349c7469/notes/support-cp20-all-good-prime-proportionality-ode.md) permits \(O(1)\) actual source partners per fixed \(c\) whose relative phase is constant. This gives the other \(O(K)\) exceptional-pair cost. All remaining different-gap fibres are bounded by Bézout on their live charts.

## 2. Same source gaps and the two independent leaves

The same-gap case of the [earlier relative-recut proof, §2](support-cp20-recut-relative-book.md#2-one-actual-relative-recut-and-its-exceptional-quotient-fibre) has no inertness requirement. Briefly \(G=G'\) at fixed \(j=j'\) has at most two actual source heads by the quadratic cofactor. If \(G\ne G'\), the given additive value fixes \(r\) on the live Möbius chart. At the two probe points \(a=x,x'\), the corresponding own head numerator vanishes with nonzero denominator \(-(j-r)f'(x)\) or its primed analogue. A nonzero constant quotient would force the other numerator's non-head factor to vanish each time, since the source head scores differ. Hence \(Q(x,x-r)/r=G'/j^2\) and \(Q(x',x'-r)/r=G/j^2\). Their difference gives \((j+r)(x+x')=2jr\), excluding \(r=-j\). Substitute \(x'=2jr/(j+r)-x\) in the first equation. Its right side has a double pole at \(r=-j\) as a rational expression, while its left side is regular, so this leaves only \(O(1)\) possible actual \(x'\)'s per first source. Thus also here only \(O(K)\) actual exceptional centre pairs are needed.

Refine the two old boundaries by their two literal companion roots for the upper. Only \(O(K)\) actual target chords are possible at either real outer shore; the two shores remain independent while masks only delete atoms. For each good ordered centre pair, any requested joint word \((H,V)\) is therefore realized by \(O(K)\) outer pairs: fix the actual left chord, thereby reading both required right relative coordinates, then apply its bounded joint fibre. The union of exceptional ordered centre pairs on either shore has size \(O(K)\) and costs at most \(O(K^2)\) true pairs per exception. The repeated-centre term has the same \(O(K^3)\) total bound. This gives \(M_{H,V}^{\rm ref}\ll K^3G^{-8}\) and then the joint fourth moment \(O(K^7G^{-16})\) because the total positive word mass is \(O(K^4G^{-8})\).

At **each exact same joint mode**, the original \(\|K_{\xi,\chi}\|_{HS}^2\) is at most four times the companion-refined HS square. This comparison is for the nonnegative spectrum only; now square and average the genuine common modes to obtain the desired original unrefined bound. No per-bin unrefined comparison at a nonprincipal value is implied. The argument also extends the one-port original averaged \(S_4\) estimate: its off-diagonal centre pair contributes \(O(K)\) actual matching target pairs away from the \(O(K)\) paid exceptions, with \(O(K^2)\) pairs each. Nothing assumes the two outer choices come from one record or an artificially shared third mode.

The [exact regression](../experiments/support-cp20-all-prime-joint-fibre.js) uses the true split \(q=421,p=131,t=20629\) six-leaf book and checks 5,032,498 joint relative computations on the complete native target chart (30 actual source pairs across the two ports), including its original actual outer chords. The maximum observed joint fibre there is 10. A separate non-pure split \(q=109\) regression checks the actual fixed primitive-line \(h=0\) exceptional additive carriers: 98,404 live recuts and 1,024 nonconstant relative comparisons. These tests do not infer the asymptotic upper from finite sampling.
