# Real cubic chord quotient cores are sparse after a divisor-priced cut

**Unrestricted eighth moment OPEN.** This is a true two-root supplier obstruction complementary to the general rank-free mask in [ac1a54d4](https://github.com/Su-long-ai/math/blob/ac1a54d4f4c1532b28d023887577fa80afd53168/notes/support-native-rank-free-masked-dilation-obstruction.md). It concerns a quotient \(z\) named by a genuine **single** chord, not a four-root or eight-root native lag and not a quotient drawn from an arbitrary member of a compact host. It uses no inertness or derivative-unit screen.

Take \(f(x)=x^3+\kappa x\), fixed integral \(\kappa\), any \(n\) actual roots of height at most \(M\), and an arbitrary actual prime bank in \([P,2P]\), \(P\ge2\). Work with genuine records
\[
 (p,x,y,z), \qquad f(x)-f(y)=pz\ne0,\quad x,y\in A .
\]
For every real \(B\ge1\), one can delete at most
\[
                    L n(1+P/B)                                      \tag{1}
\]
such genuine marked records, with \(L=M^{o(1)}\), so that each nonzero **integer** \(z\) is supported by at most \(L(1+B)\) surviving triples \((p,x,y)\) over the entire bank. All bounds also hold after applying any pre-existing support restriction. In particular there is no need to replace true records by an ambient congruence count. The output is absolute counting; for a positive weighted stock, (1) must be multiplied by its actual maximum ticket weight or charged by a verified separate ledger.

## Proof

Write \(h=x-y\), \(m=x+y\), \(W=x^2+xy+y^2+\kappa\). Chords of bounded raw height depending on \(\kappa\) cost only \(O_\kappa(1)\) nonzero chords and \(L\) prime names each. The rest have \(W\asymp_\kappa X^2>0\) on the ordinary raw dyad \(X\le\max(|x|,|y|)<2X\). We never require that the two roots lie in the same sign tail. If \(p\mid h\), then \(z=(h/p)W\), and the signed divisor of \(z\) naming \(h/p\), followed by the Eisenstein norm representation of \(W-\kappa\), leaves only \(L\) ordered triples for the fixed \(z\) over **all** \(p\).

Otherwise \(p\mid W\) and \(h\mid z\). Fix an actual divisor \(h\mid z\), set \(r=z/h>0\), \(C=h^2+4\kappa\), and \(g=\gcd(r,C)>0\) (ordinary absolute gcd, allowing \(C=0\)). The equation is exactly
\[
                          3m^2+C=4rp,\qquad p\asymp P .                  \tag{2}
\]
Equation (2) first forces \(|m|\ll_\kappa\sqrt{rP}\), independently of \(A\), because \(C\ge-4|\kappa|\). Its necessary square congruence \(3m^2\equiv-C\bmod r\) lies in \(L\) integer classes modulo a common step \(\gg r/\sqrt g\). To verify: at \(\ell^e\parallel r\), \(\ell\ne3\), put \(a=\min(e,v_\ell(C))\). If \(a=e\), the class is \(m\equiv0\bmod\ell^{\lceil e/2\rceil}\). If \(a<e\), there are no roots unless \(a\) is even; divide by \(\ell^{a/2}\), solve the unit square congruence modulo \(\ell^{e-a}\) (at most two roots at odd primes and four at \(2\)), then multiply back. The classes have step \(\ell^{e-a/2}\). At \(3\), if \(3\mid r\), either \(3\nmid C\) and there is no solution, or divide the congruence by \(3\) first; this loses at most a fixed factor in the combined step. CRT and the divisor bound now give at most
\[
                           L(1+\sqrt{Pg/r})                             \tag{3}
\]
genuine \(m\)'s for fixed \(z,h\). Every \(m\) uniquely reads \(p\) from (2) and reads \(x,y\) from parity and \((h,m)\). This does not require primality to count candidates. Summing over true signed \(h\mid z\) establishes the output bound on \(Pg/r\le B^2\).

It remains to pay **actual** marked records on \(Pg/r>B^2\). On the raw dyad \(X\) one has \(r=W/p\asymp X^2/P\), hence \(\sqrt g\gg B X/P\). From \(g\mid r,C\) and (2), \(g\mid3m^2\). The integer
\[
             d=\prod_{\ell\mid g}\ell^{\max(0,\lceil(v_\ell(g)-{\bf1}_{\ell=3})/2\rceil)}
\]
satisfies \(d\mid C,m\) and \(d\ge\sqrt{g/3}\). Since \(4(x^2+\kappa)=C+2hm+m^2\), the reduced \(d_0=d/\gcd(d,4)\) divides \(x^2+\kappa\); still \(d_0\mid m\) and \(d_0\gg B X/P\). For each fixed true \(x\) with \(x^2+\kappa\ne0\), its \(L\) possible positive divisors \(d_0\) each impose \(y\equiv-x\bmod d_0\). Inside \([-2X,2X]\) each gives \(O(1+P/B)\) integers \(y\). The at most two true \(x\)'s with \(x^2+\kappa=0\) give only \(2n\) ordered pairs and may be removed outright. Finally each actual nonzero chord \(f(x)-f(y)\) names \(L\) primes even before the extra screens, so multiplying by this divisor factor and summing actual raw dyads proves (1). This also handles \(C=0\), and it never uses a bound on \(v_\ell(r)\) for \(\ell\) in a fixed small-prime support.

## Physical scope

If a proposed prime/quotient mask uses only shifts \(pz\) taken from the original binary chord set on \(A\), its support has column degree at most \(L(1+B)\) after removing the actual records charged by (1). Taking \(B=1\) when \(P\le n^{1-\sigma}\) removes at most \(Ln^{2-\sigma}\) records and leaves subpowerly many different \(p\)'s per \(z\). More generally \(B=\max(1,P/n^{1-\sigma})\) removes at most \(Ln^{2-\sigma}\) and leaves degree \(L\max(1,P/n^{1-\sigma})\); this is useful even for a bank with \(P>n\), provided the true named bank is much larger than that degree. It rules out obtaining a dense simultaneous dilation core **just by dividing individual physical chord differences by their own prime names**, on the surviving measure. It does not rule out a core obtained from extra summed-chord structure in the actual 18-root compact set, nor give weighted cancellation of a signed eighth-moment stock.


## Verification

[Immutable exact regression](https://github.com/Su-long-ai/math/blob/17f0eec066d009b4d9d22393b0cd521bd1430c52/experiments/support_native_one_chord_quotient_core.js), PASS in [Actions run 48559646588, job 149198201759](https://github.com/Su-long-ai/math/actions/runs/48559646588/job/149198201759). It checks 6,552 finite square-pitch inputs, plus 1,180,788 same-raw and 1,080,210 different-raw true marked chords across pure and nonpure cubics. The different-raw set includes 257,040 true records at 2, 228,528 at 3, and 2,340 with \(C=0\); the explicit divisor certificate was tested on 69,590 genuine charged records. This finite experiment checks arithmetic branches; the asymptotic selector and all-bank price are proved above.
