# Chord scores in a true rank-one host, including arbitrary offsets

**Proved receiver in the critical low-fold model; no rank-one host is asserted to exist.** Consider (1) of [the all-grid theorem](original-critical-all-grids-and-raw-square-lifting.md): \(A\subset[-M,M]\cap\mathbb Z,\ |A|=n,\ M=n^{2+o(1)}\), \(f(X)=aX^3+bX^2+cX+e\) fixed integral with \(a\ne0\), and \(|k f(A)|\le n^{2+o(1)}\) for every fixed \(k\). Let \(L=n^{o(1)}\); all counts use true physical roots. For an integer \(r\le n^{1-\varepsilon}\), \(\varepsilon>0\) fixed, put \(U=1+M/r\). At a physical ordered \(r\)-chord \(x,y\in A,\ x\ne y,\ x\equiv y\bmod r\), write
\[
 u=(x-y)/r,\qquad e_r=(f(x)-f(y))/r.
\]
We may remove \(o(n)\) roots, depending only on \(r\), so that each residue row has at most \(Ln/r\) physical roots. Indeed the all-grid bound and Cauchy give \(\sum_\rho |A_\rho|^2\le Ln^2/r\). Use a sufficiently large subpower cutoff relative to its loss. The surviving set still has \(\gg n^2/r\) actual off-diagonal ordered chords by Cauchy, since \(r<n\) by a power.

Uniformly for every pair \(v,D\in\mathbb Z\), \(D>0\), and \(H\ge1\) of polynomial height, the number of retained physical chords with
\[
                           e_r\in v+D[0,H]\cap(v+D\mathbb Z)
\]
is at most
\[
              \boxed{\quad L\big(n+U^{1/2}+U^{2/3}H^{1/6}\big).\quad}          \tag{1}
\]
The offsets, signs, and step sizes of different tested hosts may be unrelated. For \(H\le U^{1+o(1)}\) there is a fixed power saving over \(\asymp n^2/r=U^{1+o(1)}\), since \(U\ge n^{1+\varepsilon-o(1)}\). In particular no \(n^{o(1)}\) translates of rank-one progressions of this length (even with unrelated steps) can cover all genuine normalized scores, or carry more than a power-small fraction of actual chords. The proof does not use score injectivity on input chords.

## 1. A centered host pays actual roots by a norm

First consider the center \(D[-H,H]\). The exact identity is
\[
 e_r=u Q(x,y),\qquad Q(x,y)=a(x^2+xy+y^2)+b(x+y)+c .
\]
For each fixed integer \(Q=q_0\) there are \(L\) ordered physical solutions, uniformly in it. Put \(X=3a x+b,\ Y=3a y+b\) so that
\[
             X^2+XY+Y^2=9a q_0+3b^2-9ac .
\]
This is the ordinary positive-definite Eisenstein norm. The representation count of a positive integer is at most six times its divisor count, by unique factorization in the Eisenstein integers; for zero there is one pair and a negative norm is impossible. Every occurring norm has polynomial height. This counts actual integer pairs; possible real or residue solutions are not substituted.

On a dyad \(V\le |u|<2V\), set \(g=\gcd(D,u)\). Membership in the center forces
\[
                          Q(x,y)=(D/g)j,\qquad |j|\le Hg/V .
\]
For \(g\le G\) enumerate divisor-many \(g\mid D\) and their actual integers \(j\). The norm just proved gives at most \(L(1+HG/V)\) true physical chords, not just gap values. If \(g>G\), there are at most \(L V/G\) permissible gap indices (only divisors \(g<2V\) matter). The all-grid raw estimate
\[
                    \sum_{0<|u|<2V} |\{x-y=ru\}|^2
                         \le L\max(n,V)
\]
therefore bounds their total actual multiplicity by
\(L\sqrt{(V/G)\max(n,V)}\), for \(1\le G\le 2V\).
Balance the bounds at \(G=V\max(n,V)^{1/3}H^{-2/3}\). If this is below 1, the unrestricted dyadic gap bound \(L\sqrt{V\max(n,V)}\) is no larger than \(L(H\max(n,V))^{1/3}\). If above \(2V\), enumerate all \(g\) and use the norm bound \(L(1+H)\), which is affordable because \(H^2\ll\max(n,V)\). Summing actual dyads with \(V\ll U\) (and \(U\ge n\) here) proves the centered bound
\[
                        L\big(1+(HU)^{1/3}\big).                             \tag{2}
\]
The argument permits sign changes and omitted points in the host. It also covers scores zero; no logarithmic dependence on the size of \(D\) is needed beyond the uniform divisor loss when the host has polynomial data. If \(D\) exceeds the full polynomial score range in the centered version, it merely allows zero.

## 2. Removing the offset by an actual shared base

Take the \(B_0\) surviving ordered chords in the stated translated progression. If \(d_x\) is the number emanating from actual \(x\), Cauchy gives at least
\[
                   \sum_x d_x(d_x-1)\ge B_0^2/n-B_0
\]
ordered distinct pairs of endpoints \(y_1,y_2\) with the same base. They are again physical \(r\)-chords and their normalized score is exactly the difference of the two selected scores, hence is in the **center** \(D[-H,H]\). A fixed actual ordered endpoint pair \((y_1,y_2)\) can be credited to at most \(Ln/r\) bases, since every such base is in their common true residue class modulo \(r\). Thus (2) bounds
\[
             B_0^2/n-B_0\le L (n/r)\big(1+(HU)^{1/3}\big).
\]
If \(B_0\le 2n\) the claim is immediate. Otherwise take square roots and use \(n^2/r\le L U\) to get (1). This argument pays arbitrarily shifted score rows; replacing a translated progression by a centered one without the true common base would not be valid. For steps \(D\) larger than the full normalized score range, a translated progression meets the physical range in at most one possible score; the usual fixed-score divisor bound (or bounded repeated score exceptions) suffices directly.

The same proof applies to **any supplied centered set** with at most \(B\) actual physical \(r\)-chords whose scores lie in it: a translate of a set with difference set in that center then has at most \(L(n+\sqrt{UB})\) actual chords. To use this on unrestricted small doubling one still needs an occupancy bound replacing (2) for an arbitrary actual low-fold score set rather than a rank-one progression.

## 3. Current interface across depths and different moduli

At a common physical span \(W\) in the regime \(W/r\ge n^{1+\eta}\), the all-grid lower bound supplies \(W/(rL)\) actual raw chord scores at each \(r\) (up to constants in the score window \(M^2 W\)). At \(r\) in a prime bank of size \(R\), counting *unnormalized* nonzero scores across those \(r\)'s costs only divisor-many certificates per physical score. Thus this union can have \(W/L\) distinct actual scores and it fits the known \(LW\) upper on the same original short score set; it is not by itself excessive. Applying (1) individually would exclude an efficient common rank-one host at this span; it does not construct a host or control the residual non-affine dependence among all the normalized sections. In particular all marginal prime projections or an arbitrary low doubling constant do not force a diagonal CRT structure to be a rank-one progression. A next test is whether the concurrent score sections at many such \(r\)'s compel a shared list of translated rank-one windows, or whether their true inter-section additive correlations can be priced without a host.

The [finite calibration](../experiments/original_chord_score_ap_receiver.py) verifies the exact normalized norm reduction, the divisibility layers, and the original common-base map into the center for pure and nonpure cubics, repeated aliases, signs, and translated steps. It does not test an asymptotic assertion.
