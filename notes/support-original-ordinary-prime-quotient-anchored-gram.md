# Ordinary four-root prime quotients: which anchor can be paid

This note concerns the **same fixed integer cubic scores and true raw
quartets**, with no model of independent residues. The unrestricted
eighth-moment theorem is open. An unanchored absolute Gram estimate of
order \(M^\epsilon n^5\) for ordinary prime quotients is false—even if
the effective quotient height is high, the cubic is nonpure, and all
retained records have exact native depth one.

Throughout \(r_2(d)=\#\{(x,y)\in A^2:f(x)-f(y)=d\}\),
\(r_4=r_2*r_2\), \(|A|=n\), and \(L=M^{o(1)}\). For a bank of actual
primes \(p\asymp P\), \(r_4(ps)\) is the original true four-root
coefficient and \(s\ne0\). We do not replace a fixed nonzero score
shift by zero.

## 1. True shifted quotient with the same exact two-root anchor

For an exact score \(c\) of two actual anchor roots, put
\[
B_c(s)=\sum_{p\asymp P}r_2(c+ps), \qquad s\ne0 .
\]
In the count below one may attach arbitrary physical coefficient
weights of absolute value at most one, varying with all real roots
and with the prime and quotient: the unweighted right sides dominate.

For any fixed \(c\),
\(\sum_{s\ne0}B_c(s)\ll Ln^2\), since each true nonzero target \(d-c\)
has only \(L\) prime divisors. Put
\(R_k(|s|)=\prod_{\ell\mid s}\ell^{\lceil v_\ell(s)/k\rceil}\).
For the full cubic \(k=3\) always suffices for the known raw
congruence bound \(L(1+M/R_k(|s|))\); for fixed nonpure depressed
cubic take \(k=2\) (bounded good-prime root multiplicity at the
square-root scale and a fixed loss at the finite bad primes).
On the **high effective modulus** shell \(R_k(|s|)\ge M\), fix
one true root \(x\). Its companion must solve
\[
f(y)\equiv f(x)-c\pmod {|s|},
\]
which gives at most \(L\) actual \(y\). Each actual ordered chord
then determines at most one \(p\), since \(s\ne0\). Thus
\(\sup_s B_c(s)\ll Ln\) on this shell. In particular,
\[
\sum_c r_2(c)\sum_{R_k(|s|)\ge M,\ s\ne0}B_c(s)^2\ll Ln^5 .
\tag{1}
\]
This is the Gram retaining the **same true anchor score c** on both
sides; it also pays the more restrictive common physical anchor pair.
The nonpure shell \(|s|\ge M^2\) suffices, since \(R_2(|s|)\ge\sqrt{|s|}\).

Before any shell restriction, \(B_c(s)\ll LP\) after removing
\(d=0\), and the preceding \(\ell^1\) bound therefore gives the
uniform whole same-anchor Gram \(O(Ln^4P)\). With the restored
zero-target cost below, this is already power-small against an
actual \(T\ge n^{5+\delta}\) on any selectable bank
\(P=n^{1+\beta}\), \(\beta<\delta\). Thus \(Ln^5\) for every
intermediate height is not necessary to beat that particular
excess benchmark; the missing interface is supply of a genuine
common anchor or signed control across different anchors.

The elementary congruence count behind the cutoff can be checked
directly on \(f(x)=x^3+\kappa x\). For modulus \(\ell^e\), four
different classes modulo \(\ell^{\lceil e/3\rceil}\) would give four
actual solutions whose third divided difference is \(1\); in its
Lagrange expression every numerator is divisible by \(\ell^e\)
after subtracting the fixed right side, and each three-difference
denominator has valuation below \(e\), a contradiction. For
\(\kappa\ne0\) and \(\ell\nmid 6\kappa\), simple roots mod \(\ell\)
lift uniquely. A singular mod-\(\ell\) root \(r\) is nonzero and the
second divided difference of any three lifts is \(x+y+z\equiv3r\)
a unit. Three different classes modulo
\(\ell^{\lceil e/2\rceil}\) contradict the same interpolation
formula. At each fixed bad \(\ell\), first partition modulo
\(\ell^B\), \(B>v_\ell(6\kappa)+2\). When
\(v_\ell(f'(r))<B\) the first divided difference within the class
has exactly that valuation, forcing a single class modulo
\(\ell^{e-O_f(1)}\). Otherwise \(3r^2+\kappa\equiv0\pmod{\ell^B}\)
implies \(v_\ell(3r)<B\), and the second divided difference in
that class has this fixed valuation. The same three-lift argument
loses only \(O_f(1)\) powers of \(\ell\) from the square-root
exponent. The finite losses are constants, and CRT gives
\(L(1+M/R_k(|s|))\) actual roots. A fixed affine lattice change
from a general integer cubic changes only fixed constants.

There is a separate very short shell without a congruence hypothesis.
For \(d\ne0\), \(r_2(d)\ll L\) by actual gap factoring. With zero
physical chord scores removed, \(B_c(s)\ll LP\), so the anchored
Gram on at most \(S\) chosen nonzero quotient labels (even per anchor) costs \(Ln^2 P^2 S\), which fits \(Ln^5\)
for \(S\le n^3/P^2\). The zero target \(d=0\) may be restored to
this Gram at \(O(Ln^4)\): for each \(c\ne0\), at most \(L\) primes
divide \(c\), and each \(s=-c/p\) has at most one such prime; the
weighted square costs \(\sum_c r_2(c)O(Ln^2)\).
The same-prime Gram term with all target \(d\ne0\) costs \(Ln^4\)
over all \(s\), by the true divisors of \(d-c\) and
\(r_2(d)^2\ll Lr_2(d)\); with \(d=0\) its contribution is at most
\(Ln^4\) by the preceding argument.

Neither (1) nor the short bound permits coalescing different
unrestricted anchor scores. For example, let
\(a_s=\sum_c r_2(c)B_c(s)\) for one common mask and \(w=\sum_c r_2(c)\).
When \(w=n^2\), the exact ordinary subtraction identity is
\[
\sum_c r_2(c)\sum_s \left|B_c(s)-a_s/n^2\right|^2
=\sum_c r_2(c)\sum_s |B_c(s)|^2-\sum_s |a_s|^2/n^2.
\]
It does not identify the mean-free vectors with the original
calibrated native weights. If the original data were known to use
only \(K\) distinct active anchor instances per \(s\), Cauchy
incurs \(K\); there is no free such bound.

## 2. Same fixed affine raw label, a different receiver

If the two true chords have exactly the same fixed raw affine
label \(x-\lambda y\), \(\lambda\ne0\), let \(\rho(D)\) be their
true score-difference count. The companion
[raw projection proof](support-original-raw-projected-chord-restricted-hua.md)
gives \(\rho(D)\ll L\) for \(D\ne0\) outside a globally \(O(n^2)\)
physical norm-zero stock. There are at most \(n^3\) total collisions,
by three free roots. Thus for the regular normalized quotient,
\(\|\sum_p\rho(ps)\|_1\ll Ln^3\) by prime-divisor tagging and
\(\|\sum_p\rho(ps)\|_\infty\ll LP\).
Its squared norm plus the genuine exceptional part is
\(O(L(Pn^3+n^4))\), at most \(Ln^5\) for \(P\le n^2\).
For any fixed nonlinear label with all-level raw collision count
\(Ln^2\) the analogous squared normalized norm is at most \(Ln^4\).
These are actual payable coincidence gates. The same label on the
two designated chords of an original octet is itself deleted at
\(Ln^4\) by the raw projection energy bound, not supplied by an
arbitrary excess. Naming each quartet's own slope does not give
a common slope.

## 3. A nonpure high-height, genuine depth-one obstruction to unanchored pooling

Fix an integer \(\kappa\ne0\) and \(f(x)=x^3+\kappa x\).
Take parameters
\[
0<\beta<1/2,\qquad 1/2<\eta<(1+\beta)/2,\qquad
m=\lfloor N^\eta\rfloor,\quad P\asymp N^{1+\beta}.
\]
Use the actual roots \(A=m[1,N]\), so \(M=mN\); if desired, include
\((m+1)[1,N]\) in the alphabet to make it primitive without damaging
a lower bound using just the first block. Use two genuine lower
indices in \(I=[N/8,N/4]\) and two genuine upper indices in
\(J=[3N/4,N]\), rounding endpoints. For each such quartet the
physical score difference is
\[
D=m(m^2D_3+\kappa D_1),\quad
D_3=x^3+y^3-z^3-w^3,\quad D_1=x+y-z-w.
\]
It has \(|D|\asymp m^3N^3\) and \(D_1\ne0\). The lower and upper
intervals of true raw roots are disjoint.

For every \(p\asymp P\) let \(S_I(k)=\sum_{u\in I}e(kf(mu)/p)\)
and likewise \(S_J\). As \(p>N\) and the cubic is nonconstant
modulo \(p\), \(p^{-1}\sum_k|S_J(k)|^2\le 3N\).
For \(k\ne0\pmod p\), twice Weyl differencing gives
\[
|S_I(k)|^4\ll N
\sum_{|h_1|,|h_2|\le N}
\min\left(N,\|6m^3kh_1h_2/p\|^{-1}\right)\ll LN^3.
\]
The zero-shift terms cost \(O(N^2)\) inside the sum.
For the other terms use divisor multiplicity for \(h_1h_2\),
then complete residue blocks modulo \(p\); each block costs
\(O(p\log N)\) and \(p<N^2\). This applies with the actual lower
linear term \(\kappa m u\), not just to monomial scores.
The actual residue overlap
\(p^{-1}\sum_k S_I(k)^2\overline{S_J(k)^2}\)
therefore has main term \(\asymp N^4/p\) and error \(LN^{5/2}\).
Since \(\beta<1/2\) this leaves \(\gg N^4/p\) true quartets for
every sufficiently large prime in the bank.

Next remove repeated same-side roots, which cost \(O(N^2)\) by
the bounded cubic fibre mod \(p\) upon fixing the repeated root and
one opposing root. Cross-side repeats were already impossible.
Remove also \(p^2\mid D\). An actual value \(D\) fixes \(D_1,D_3\)
uniquely, because \(m^2\gg_\kappa N\) and \(\kappa\ne0\).
Putting \(j=x-z,\ k=y-w\), both strictly negative, fix \(j\)
in \(O(N)\) ways and use \(j+k=D_1\); the remaining equation
\[
3j(x+z)^2+3k(y+w)^2=4D_3-j^3-k^3
\]
is a definite binary norm of polynomial height, so costs \(L\)
per choice. The norm estimate is the quadratic-field/ideal bound
from the companion note. Thus \(D\) has at most \(LN\) actual
representations in the chosen boxes. Since \(m\mid D\) and
\(p\nmid m\), true depth at least two restricts \(D\) to a multiple
of \(mp^2\). There are \(O(m^2N^3/p^2)\) such nonzero values, for a
loss of \(Lm^2N^4/p^2=o(N^4/p)\) by \(2\eta<1+\beta\).
We retain \(\gg N^4/p\) proper quartets of exact depth one.

The retained \(s=D/p\) are true ordinary integer quotients, all
divisible by \(m\) and with
\[
|s|\asymp m^3N^3/P\gg (mN)^2=M^2
\]
by \(\eta>\beta\). Their total support size is
\(O(m^2 N^3/P)\). There are \(\gg P/\log P\) true primes in
a fixed dyadic bank. Hence the retained pooled nonnegative
coefficient \(a_s\) obeys
\[
\boxed{\qquad
\sum_s a_s^2\gg \frac{N^5 P}{m^2\log^2 P}
=N^{5+(1+\beta-2\eta)-o(1)} .
\qquad}
\]
This exceeds an \(Ln^5\) unanchored absolute bound by a fixed power,
even on the high effective shell where (1) holds. It is not a
counterexample to the eighth-moment theorem, and no assertion is
made here about common-band calibrated winners or 8-/16-root
private completion in this nonpure example. It shows why a receiver
must use a genuine anchor coincidence or nontrivial signed
cancellation, not merely raw height and removal of deep residue
records.

One can also show that the nuisance lattice need not divide the actual
anchor score. Use two raw progressions \(m[1,N]+r\) and \(m[1,N]+r'\)
for prime \(m\asymp N^\eta\), with fixed \(r,r'\) satisfying
\(f(r)\ne f(r')\) as integers. Choose one root from each residue class
on both signs, from lower and upper index intervals respectively.
The modulus-\(p\) count has the same Weyl bound, taking the two
lower Fourier factors in the sup norm and the two upper factors in
Cauchy. The two constant offsets cancel, so \(m\mid D\) and the
same high-effective pooled lower follows. A true anchor chosen across
the classes is nonzero mod \(m\). This observation about shifted
classes does **not** require or assert depth one there; the earlier
uniqueness of \(D_1,D_3\) does not apply to this shifted refinement.
