# The planar cubic ruling obstruction for every fixed cubic

The planar part of the [pure high-weight carrier cutoff](https://github.com/Su-long-ai/math/blob/43506f1dbeee3034c820fe7a043c546707f2d9da/notes/support-pure-two-boundary-cubic-rulings.md) also holds with fixed nonzero \(\kappa\). The proof needs an extra local pole case; simply replacing the pure cubic by \(X^3+\kappa X\) in the former score-valuation identity is incorrect. This note does **not** transfer the pure Fermat CM price for line, conic or twisted-cubic names to a nonpure level.

Keep the original smooth nonzero exact level \(V_t\) of \(f(X)=X^3+\kappa X\), and a live geometrically integral genuine two-boundary carrier of gap bidegree at most \((2,2)\) for which the raw head theorem holds. Its physical pair projections both have degree four and \(S\sim mH\) as before. Then \(m\ge5\) is incompatible with a moving family of integral planar cubics on this \(S\).

The rank-two projection exclusion in §1 of the linked note works unchanged. In each fixed other-chord score cubic \(f(u)-f(v)=h\), the rational point \(Q_0=(u=v,W=0)\) is a flex, and \((u,v)\mapsto(-v,-u)\) is the inversion fixing it. The other two infinity points are distinct inverses (they need not be flexes). The generic physical four-point fibre consists of two genuine midpoint reverse pairs, so has zero group sum, whereas a rank-two plane ruling would make the sum \(-2Q\) for its fixed center at infinity \(Q\). Thus \(Q=Q_0\), and the original residual boundary with full opposite gap variation forbids that center, as before. The argument for a single moving family again uses Hodge square zero on the resolution, independent of whether more than one family exists.

## 1. Local linear-score cancellation and the Smith index

We are left with a generic \(W\)-preserving graph matrix \(M\) between the two genuine chord planes and its inverse. At a DVR let \(r,r'\) be the largest pole orders of their coefficients, and let \(a\le b\le c\) be the Smith valuations of \(M\), so \(a=-r,\ c=r'\). The two normalized Plücker envelopes have sum
\[
                              q+q'=r+r'+|b|.
\]
Write \(L_\zeta=U-\zeta V\), for \(\zeta^3=1\), and \(s=\max v(L_\zeta)\). If \(r>0\) then the pure part has valuation \(s-2r\) and \(s\le r'\). Define \(p\) to be the pole order of the **actual** homogeneous directed score
\[
              U^3-V^3+\kappa(U-V)W^2 .
\]
Except in the following severe case, \(p\ge(2r-s)_+\). Indeed if the distinguished root is \(1\), the linear term has valuation \(s\), higher than the pure term. Otherwise the linear term has valuation \(-r\), so can cancel the leading pure term only when \(s=r\). In that case, write \(U=\zeta V+L_\zeta\). Strict cancellation of the leading term requires
\[
  V_{\mathrm{lead}}\left(3\zeta^2 V_{\mathrm{lead}}
             (L_\zeta)_{\mathrm{lead}}+\kappa(\zeta-1)W^2\right)=0
\]
as a polynomial, forcing both nonzero leading linear forms \(V_{\mathrm{lead}}\) and \((L_\zeta)_{\mathrm{lead}}\) to be scalar multiples of \(W\). This is the severe case. If the inverse is severe the identical description applies after transposing the literal roles.

In a severe case for \(M\) one has **\(b>0\) and \(r'>r\)**. For the first assertion, change the row basis to \(V,L_\zeta,W\). The \(V\)-linear coefficients in \(X,Y\) have valuation \(>-r\); those of \(L_\zeta\) have valuation \(>r\). Their pairwise wedges therefore have minimum valuation \(>-r\), while the smallest row coefficient has valuation \(-r\). This is exactly \(a+b>a\). For the second assertion, composing \(L_\zeta\) with \(M^{-1}\) gives the ordinary primitive linear form \(U-\zeta V\). If \(r'\le r\), its \(X,Y\) contributions have positive valuation (they started at valuation \(>r\)); its \(W\) coefficient remains positive because the inverse leaves \(W\) unchanged. This is impossible. In particular both sides can never be severe simultaneously, and neither is severe for \(b=0\).

If \(b<0\), the same minimum-minor comparison as in the pure proof gives \(s\le b<0\), hence no severity and \(p\ge2r+|b|\). If the inverse is nonsevere, \(p'\ge(2r'-r)_+\) and these pay \(r+r'+|b|\). If the inverse is severe then \(r>r'\), so the first bound alone pays it. The \(b>0\) case is the transposed calculation; for \(b=0\) combine the two ordinary bounds. Thus the exact local inequality
\[
                              p+p'\ge q+q'
\]
survives all nonpure cancellations.

## 2. No free zero at a degenerate plane and the degree cap

The sum of actual score pole orders on the parameter curve is still exactly four in either direction, not just an upper bound for a chosen residue family. As in the pure proof, at a nongraph place with score limit regular, a spurious zero for a generic upper pair would require that limit to equal the irreducible ternary cubic \(f(X)-f(Y)-t\) in homogeneous coordinates.

If the distinguished root is \(1\), the original argument still gives only the zero form or a linear form times a square, because the linear term is then negligible at a regular score. If the root is not \(1\), a regular score at a matrix pole necessarily comes from the severe case. There the exact expression has the form
\[
 V\,[3\zeta^2 L_\zeta V+\kappa(\zeta-1)W^2]
                  +3\zeta L_\zeta^2V+L_\zeta^3+\kappa L_\zeta W^2 .
\]
The three trailing terms have strictly positive valuation. If the first term is regular and has nonzero constant term, that term is the leading form of \(V\) times the leading coefficient of its bracket, so is divisible by \(W\). It cannot be the irreducible original score \(f(X)-f(Y)=t\). Thus the exact pole count comes from the same genuine four-point physical projection, and holds independently on its other shore.

Summing gives the common Plücker degree at most four and hence a plane scroll of degree at most four, by the same general-line Schubert count. Its intersection with \(V_t\) cannot contain a surface of degree \(3m>12\). Consequently the **nonpure planar** degree-three ruling is excluded under the same \(m\ge5\) original conditions, regardless of singularities of \(S\).

[Exact severe-pole regression](https://github.com/Su-long-ai/math/blob/22d7f59ca3e5001f689264f6ab7fbfcfc5ba0f/experiments/support-fixed-cubic-planar-severe-pole.js) checks 207 cancelling Laurent models over \(\mathbb Z[\omega]\) and 54 regular limits with the forced \(W\) factor. It illustrates the exception and does not establish genericity or a new full nonpure eighth moment.
