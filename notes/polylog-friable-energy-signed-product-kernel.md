# Signed complete prime-power kernels for the true product tag

2026-12-15 UTC · **Complete arithmetic cancellation only.**
The passage to the actual smooth weighted stock at a true angle
is still open.

Use the physical slot signs and put \(z=(a,b,-c,-d)\),
\(H=z_1+\cdots+z_4\), \(P=z_1z_2z_3z_4=abcd\). At an odd
prime power \(q=p^j\) with \(p\ge7,j\ge2\), unit \(k,\ell\),
and an ordinary linear twist \(t\), consider
\[
     \mathcal C_q(t;k,\ell)=q^{-4}
         \sum_{z\in(\mathbb Z/q)^{\times 4}}
         e_q\!\left(H\,[t+k/P+\ell P]\right).
\]
This uses the two literal addresses \(H/P\) and \(HP\),
not a word-dependent numerator. If \(t^2-4k\ell\) is
a nonsquare modulo \(p\), and \(t^2+60k\ell\ne0\bmod p\),
then \(|\mathcal C_q|\le8q^{-2}\).
At \(t=0\) the second guard is automatic; for example the
complete \(t=0,k=\ell=1\) kernel vanishes at \(p=19,j\ge2\),
where it has no critical point at all.

## 1. Genuine signed stationary equations

Put \(A=t+k/P+\ell P\),
\(B=P A'=-k/P+\ell P\), and \(C=P B'=k/P+\ell P\).
The derivative in the \(i\)-th signed coordinate is
\(A+H B/z_i\). The \(H=0\) critical branch would require
\(A=0\), excluded by the first discriminant. In the other
branch both \(A\) and \(B\) are nonzero: a simultaneous
zero would also make the first discriminant zero.
Then all signed \(z_i\) equal some unit \(v\), so \(H=4v\),
\(P=v^4\), and \(A+4B=0\). Equivalently
\[
               5\ell v^8+t v^4-3k=0.
\]
There are at most eight such points. In particular at \(p=19\),
\(t=0,k=\ell=1\) requires \(v^8=3/5\bmod p\), which is
a nonsquare while \(-1\) is a nonsquare as required.

At the critical point the Hessian is
\((2B+4C)\mathbf1\mathbf1^{\mathsf T}/v-(4B/v)I\).
Its three transverse eigenvalues are \(-4B/v\) and its
longitudinal one is \(4(B+4C)/v\). The latter cannot vanish:
\(B+4C=0\) would give \(5\ell P^2+3k=0\);
substitute in \(5\ell P^2+tP-3k=0\) to get \(t^2+60k\ell=0\).
Thus all critical points lift uniquely.

For \(j=2m\), splitting off the \(m\) high digits first
forces stationarity modulo \(p^m\); each lift contributes
at most \(p^{4m}\) unnormalized. For \(j=2m+1\), stationarity
modulo \(p^m\) again survives, and the central digit gives a
rank-four quadratic Gauss sum of magnitude \(p^2\).
The remaining factor is \(p^{4m}\), giving the same
normalized \(8q^{-2}\) upper. The rational Taylor expansion
is valid in unit classes, including the case \(m=1\) at odd
depth, since its third-order remainder is then already zero
modulo \(p^j\).

## 2. Mixed linear modes and the short degeneration menu

Attach an arbitrary twist \(\sum_i t_i z_i\) to
\(H(k/P+\ell P)\), now taking \(A=k/P+\ell P\) and
retaining \(B,C\). If the four residues \(t_i\bmod p\)
are not all equal then \(H=0\) cannot be critical.
At any other critical point \(B\ne0\), \(A+t_i\ne0\), and
\[
    z_i=-HB/(A+t_i),\qquad
    1+B\sum_i (A+t_i)^{-1}=0.                                    \tag{1}
\]
The last rational function is not identically zero:
its limit at infinity is 5, a unit. Clearing the four
quadratic denominators in \(P\) gives degree at most eight
and leading coefficient \(5\ell^4\).
Each admissible \(P\) leaves a quartic equation for \(H\)
from \(\prod z_i=P\), and then all \(z_i\) are fixed.
Thus there are at most 32 critical points modulo \(p\),
and the normalized complete \(p^2\) kernel is \(O(p^{-4})\),
without any Hessian hypothesis.

For larger depth, at a critical point the Hessian after
left/right scaling by \(\operatorname{diag}(z_i)\) is
\[
 B(z\mathbf1^\mathsf T+\mathbf1 z^\mathsf T)
    +H C\,\mathbf1\mathbf1^\mathsf T-HB I .
\]
Its nullspace, when nontrivial, lies in the direction
\(z\): sum the null-vector equation to eliminate its
component parallel to \(\mathbf1\).
Degeneracy is exactly \(\sum z_i^2+H^2C/B=0\), or
equivalently that (1) has a repeated root in \(P\).
For fixed \(t_1,t_2,t_3\), isolate
\[
 t_4=-A-\frac{B}{1+B\sum_{i=1}^3(A+t_i)^{-1}} .
\]
This rational function has leading behavior
\(-5\ell P/4\), hence is not inseparable.
Its finitely many critical values are an \(O(1)\) exceptional
menu for \(t_4\bmod p\). Outside the menu the same even/odd
stationary phase gives \(O(q^{-2})\) in the noncommon modes.

The distinction between mixed modulo \(p\) and mixed only
modulo \(p^2\) is necessary. At depth two set \(k=\ell=1\)
and take \((t_1,t_2,t_3,t_4)=(-2+p,-2,-2,-2)\). All points
with \(P=1\bmod p\) are critical and their phase modulo
\(p^2\) is \(p z_1\), since \(P+P^{-1}-2=(P-1)^2/P\).
Each unit value of \(z_1\bmod p\) occurs \((p-1)^2\)
times on this component. After the high-digit sum its
normalized contribution is \(-(p-1)^2/p^4\).
The only other possible stationary points have all \(z_i\)
equal and \(P=-3/5\); they give \(O(p^{-4})\) in total.
Thus a bound \(O(p^{-4})\) would be false with a weaker
twist guard.

## 3. What still needs an actual physical transfer

The unaltered product tag \(J=HP\) of a nonzero true dyadic
word has \(|J|\gg T^4\). For **any** integrable real-angle
test with Fourier support \(|n|<cT^4\), integration against
the exact full product-tag carrier therefore keeps only its
physical equality mass, regardless of location of the
angle window. For example a translated positive Fejér test
is exact with width of order \(T^{-4}\).
This is a better true reference, but it is not by itself
a low carrier estimate on that window.

Linearizing the residual \(\delta HP\) near
\(\theta=\ell/q+\delta\) at that width sees an effective
ordinary linear angle \(\delta P\) of order one.
Even if a genuine short-\(H\) restriction and real product
boxes make this linearization accurate, the common linear
modes run through the previously problematic resonant
residues. When all four \(t_i\) are the same, those residues
can have a positive \(H=0\) stationary component.
The bounds in §§1–2 do not allow one simply to discard it.
Likewise, the completed finite-field input is not the
original sparse smooth weighting. The remaining test is
an independent way to transfer signed complete cancellation
to that same real product-tag bank without losing the
reference or restoring the common-mode saddle.


### Depth one, common twist

The same normalized \(O(p^{-2})\) bound at depth one also
follows from the prime-field rank-four Kloosterman trace,
when \(t^2-4k\ell\) is nonsquare. Group the complete sum
by \(P\), then rescale all coordinates by \(A(P)\ne0\).
This makes the raw sum
\(\sum_{P\in\mathbb F_p^\times}\mathrm{Kl}_4(g(P))\), where
\(g(P)=(\ell P^2+tP+k)^4/P^3\).
Pull back the rank-four pure weight-three Kloosterman sheaf
of [Katz, GKM, §§4.1 and 7.4](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf)
along this map. On the projective line with its four
geometric punctures the ramification is tame at the two
quadratic roots, and the pole orders 3 and 5 (prime to \(p\))
give Swan conductors 3 and 5 at zero and infinity. Total
wildness there rules out top compact-support cohomology.
The compact-support first cohomology has dimension 16 by
Grothendieck–Ogg–Shafarevich, and the weight bound gives
\(\le16p^2\) for the raw sum. The second discriminant is
not needed at depth one; this argument concerns common
twists only.


### Reproduction

[Independent research-branch replay](https://github.com/Su-long-ai/math/actions/runs/49632668992/job/152857726173)
passed exact cyclotomic comparisons at depth two, rank-four
depth-three digit magnitudes, and the mixed root ledgers.
The discriminant algebra and mixed rational derivative
were independently checked. These are arithmetic checks,
not evidence of a weighted physical transfer.


## 4. Exact sparse transfer of the common stationary block

Use the Fourier convention
\(\widehat K(t)=q^{-4}\sum_z K(z)e_q(-t\cdot z)\), where
\(K(z)=e_q(HA(P))\), \(A(P)=k/P+\ell P\), on unit words
and is zero otherwise. At \(q=p^2\), on the stationary
residues with \(H=0\bmod p\) the gradient forces
\(t_i\equiv A(P)\pmod p\) in every slot. Write
\(t_i=t_0+p\tau_i\) in that common class. Its stationary
phase is \(e_p(-\tau\cdot z)\), since
\(H(A(P)-t_0)\equiv0\bmod p^2\). Summing all \(\tau\)
against the original Fourier weights before taking
absolute values forces the physical residue vector.
Thus this exact block has the physical word weight
\[
        {\bf1}_{p\mid H}\,e_p((H/p)A(P)).
\]
One can multiply by any unchanged real word weight,
in particular the true \(e(\delta HP)\) factor. The
block contains the entire reference equality coefficient.
A true-angle read is therefore exact but not a low bound.

Projecting onto all common modes \(t_i\equiv t_0\bmod p\)
amounts to averaging \(z\mapsto z+pu\) for
\(\sum_i u_i=0\bmod p\). The phase varies by
\(pHB\sum_i u_i/z_i\); additive orthogonality gives
\[
   K(z){\bf1}_{HB=0\bmod p\ \text{or}\ z_1=z_2=z_3=z_4\bmod p}.
\]
The complementary mixed-coordinate projection is thus
zero on every true equality word. One cannot remove
these common modes and still read the original energy.

At \(X=700,y=(\log700)^{3/2},p=17\), the true even smooth
roots \((686,700;392,416)\) have \(H=2p^2\) and are
all \(p\)-units. Their modular phase is 1 throughout
the \(p^2\)-grid, for every \(k,\ell\); only the true
real tag separates this ordinary alias.

### Nonresonant lifted averages and a narrower exact bank

At \(q=p^j,\ j\ge2\), average \(k,\ell\) independently
over their lifts from fixed unit residues \(k_0,\ell_0
\bmod p\). Their high digits force \(p^{j-1}\mid H\)
in the physical word. Thus a positive true real-angle
test with Fourier support below \(p^{j-1}(X/2)^4\)
still reads exact equality **after** the lift average.
This window is narrower than the original \(X^{-4}\)
scale, and its center may even depend on \(k_0,\ell_0\)
if common to their lifts.

A further uniform average over \(\chi(-k_0\ell_0)=-1\)
has normalized multiplier \(-1/(p-1)\) at
\(h=H/p^{j-1}\not\equiv0\bmod p\), and \(1\) otherwise.
Indeed rescale \(k_0,\ell_0\) by \(P^{-1},P\);
the unrestricted unit product sum at nonzero \(h\)
is \(1\), while the character-weighted version with
\(\chi(-k_0\ell_0)\) is \(p\) by the quadratic Gauss square.
This is exactly the primitive Ramanujan projector and
has negative aliases. On \(p\asymp B\) of fixed
positive-power size, divisibility alone costs at most
\(X^{4/3+o(1)}/B^2\) for the averaged negative aliases
at \(j=2\), small below \(X^{3/4}\) for
\(B>X^{7/24+\epsilon}\). Neither identity gives an
independent low estimate on the same sparse stock.
