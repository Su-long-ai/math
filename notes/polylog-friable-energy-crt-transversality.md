# True-source CRT transversality by smooth divisor entropy

OPEN. This is a different source restriction, not a claim about a generic
local block, nor an estimate forcing many prime phases to align. It works
on the actual equality words before converting any count into signed
Fourier quantities.

Put \(T=X\), \(y=(\log T)^{3/2}\), and let \(S\subset[1,T]\) be the
actual even smooth stock (any dyadic trimming is allowed). Write
\(E=\#\{(x_1,x_2,x_3,x_4)\in S^4:x_1+x_2=x_3+x_4\}\).
Fix \(\eta>0\), use primes \(p\in(y/2,y]\), and set
\(k=\lfloor\eta\log T/\log y\rfloor\). Select \(m\) uniformly
among the squarefree products of \(k\) distinct such primes. All
\(m=T^{\eta+o(1)}\), and there are \(T^{\eta/3+o(1)}\) choices.
Indeed the prime menu has size \(\asymp y/\log y\) and
\(\log\binom{\#\mathcal P}{k}=(\eta/3+o(1))\log T\).

## 1. Fixed source: quantitative CRT exceptional-divisor measure

For any fixed nonzero integer \(Z\) with \(|Z|\le T^C\) (fixed \(C\)),
and any fixed \(0<\zeta<\eta\),
\[
 \Pr_m\big((m,Z)\ge T^\zeta\big)\ll T^{-\zeta/3+o(1)}.
\]
The genuine \(g=(m,Z)\) is one of \(T^{o(1)}\) divisors of \(Z\).
For a fixed eligible \(g\) with \(r\) prime factors, the conditional
completion ratio is \(\binom{|\mathcal P|-r}{k-r}/\binom{|\mathcal P|}{k}
\le (k/|\mathcal P|)^r\).
Here \(r\ge\zeta\log T/\log y\), and
\(k/|\mathcal P|\ll(\log T)^{-1/2}\). Summing over true divisors
gives the result. This proof does not assume divisibility independent
from the root stock or from the equality constraint.

For any one fixed nonzero \(Z\) in the same range one can impose
\((m,Z)=1\) at cost only \(T^{o(1)}\). In fact at most
\(O_C(\log T/\log\log T)\) of the available primes divide \(Z\),
so the survival fraction is at least
\(\exp(-O_C(k(\log T/\log\log T)/|\mathcal P|))=T^{-o(1)}\).
This remains true for a fixed finite family by taking the genuine
nonzero product. In particular make all four roots units without
requiring a prime palette chosen in advance.

## 2. Honest algebraic degeneracies and all-source transversality

A nonzero-polynomial condition means nonzero **after** substituting
\(x_4=x_1+x_2-x_3\); otherwise it is not an exceptional condition.
For a fixed degree bound, the number of actual equality words on
which such a polynomial \(P\) vanishes over the integers is
\(O_{\deg P}(|S|^2)\). Indeed the substituted nonzero polynomial
in three variables has at most \(d|S|^2\) zeros in \(S^3\)
by the elementary grid root bound, and \(x_4\) was determined.
This does not require the stock to be random.

For a finite list of such polynomial conditions, discard that
actual \(O(T^{2/3+o(1)})\) collection and impose
\((m,x_1x_2x_3x_4\prod P(x))=1\).
Averaging gives **one common** \(m\) with at least
\(T^{-o(1)}(E-O(T^{2/3+o(1)}))\) surviving genuine words.
All the prescribed conclusions hold at **every** prime
dividing this one modulus for each surviving word.

For a polynomial-length menu (\(\le T^\kappa\), fixed degree
and polynomial height) the genuine integer-zero union instead
costs \(T^{2/3+\kappa+o(1)}\). After imposing the finite prime-unit
conditions as before, choose \(\zeta>3\kappa\).
The probability a fixed other word has
\((m,P(x))\ge T^\zeta\) for **any** menu member is
\(T^{\kappa-\zeta/3+o(1)}\), negligible against the
\(T^{-o(1)}\) survival. Thus one common modulus retains
the same order of true energy with every menu member failing
at only a small divisor of \(m\). No union over menu members'
bad primes is asserted: large menus may jointly cover all primes.
The useful regime, for example, is \(\kappa=.002\),
\(\zeta=.01\), \(\eta=.35\), with the discarded integer
exact relations having exponent at most .668667.

Examples of fixed conditions include pair differences (paying
their actual integer diagonal first) and the true crossing
\(x_1x_3-x_2x_4\), whose integer zero on the equality plane
reduces to \(x_2=x_3\) since \(x_1+x_2>0\).
A nonzero coefficient-vector menu of height \(T^{.0005}\)
gives \(\kappa=.002+o(1)\) for extra linear forms after discarding
forms proportional to the equality itself. A universal modular
linear-dependence claim is not being made.

## 3. The resulting mask is an exact signed carrier

Choose any integer \(L>2T\) and put \(q=mL\). Average over
\(a\bmod q\) with \(a\bmod m\) unit, keeping all \(L\) lifts
for each such residue. Define the actual residue blocks
\[
 B_i(a;A)=\sum_{x\in S:\,ax\equiv A\bmod m}e_q(ax).
\]
For any bounded mask \(W(A_1,\ldots,A_4)\), the signed four-block
product averaged over these \(a\)'s is **exactly**
\[
 \sum_{\substack{x\in S^4\\x_1+x_2=x_3+x_4}}
    \frac1{\phi(m)}\sum_{b\bmod m}^{*}W(bx_1,bx_2,bx_3,bx_4).
\]
At fixed \(b\), writing \(a=b+jm\), the mask is constant,
and the complete lift sum imposes \(L\mid x_1+x_2-x_3-x_4\).
There are no other integer solutions to this congruence.
In particular homogeneous polynomial unit and gcd masks from
§2 are unchanged by the common unit action and return precisely
the corresponding genuine nonnegative selected count. No generic
operator comparison was used.

As a check on the specific kind of nonstationary pruning this
can certify, take a mask accepting a sparse list \(R\) for
\(A_1-A_3\bmod m\). For a fixed true difference \(h\), writing
\(g=(m,h)\), its multiplier orbit is uniform on the
\(\phi(m/g)\) residues with gcd exactly \(g\).
Its retained fraction is exactly
\(|R\cap\{a:(a,m)=g\}|/\phi(m/g)\); no assumption about h
within that orbit is needed. The same holds for homogeneous
degree-one forms. For degree \(d>1\) the orbit is instead a
dth-power coset; one cannot use the entire unit orbit, though
its index is \(\le d^{\omega(m)}=T^{o(1)}\).
Thus masks supported on an explicitly sparse set within the
true unit orbit do buy a genuine power. The converse dense
transversal mask by itself gives no saving.

## Unpaid global step

The receiver supplies a modulus with a subpower fraction of original equality
mass on a nonsingular real source and a literal mask to preserve it
in any signed calculation. The polynomial avoidance does not by
itself bound dense phase interactions over these good CRT factors.
A next falsifiable target is a signed comparison for the actual
masked four-block integral with discriminant units, using its
CRT dispersion. A factorization of the mask alone does not
factorize the smooth-root coefficient as a tensor. In particular,
bounding a synthetic local block operator, assuming independent
root digits, or deleting a tuple-dependent set of bad primes and
then treating the new modulus as common would not finish this
step. The target energy bound remains open.

## 4. Three-dimensional same-word box discrepancy with units

This resolves one concrete signed sector without a generic local norm.
Set \(u=(x_1,x_1-x_3,x_1-x_4)\), three independent linear coordinates
on the actual equality plane. Retain the true unit-root condition.
Use §2 with the menu \(w\cdot u\), \(0<\|w\|_\infty\le T^{.026}\),
and \((\eta,\zeta)=(.35,.24)\). The menu exponent is .078,
so its integer-zero cost is \(T^{.744667+o(1)}\), and
\(.24>3(.078)\). On every remaining true word and for every
\(m'\mid m\) with \(m'>T^{.24}\) there is no such nonzero w with
\(w\cdot u=0\bmod m'\). These properties are invariant under the
common mod-m unit action.

Let \(I_i\) be arbitrary real intervals on the normalized unit circle,
of lengths between \(T^{-.02}\) and \(2T^{-.02}\). Their centers may
depend on the **actual fixed word**, but not on the unit \(b\).
For each retained word,
\[
 \frac{\#\{b\bmod m:(b,m)=1,\ b u_i/m\bmod1\in I_i\ (1\le i\le3)\}}
 {\phi(m)}
 = \bigl(1+O(T^{-.006+o(1)})\bigr)\prod_{i=1}^3 |I_i|.
\]
Here the count is over the genuine **joint** orbit, not the product
of its individual coordinates by assumption. A proof:

* With \(m'\mid m\) above the threshold, let
  \(\Lambda=\{v\in\mathbb Z^3:v\bmod m'\in\langle u\rangle\}\).
  Since \(u_1\) is a unit, \(\det\Lambda=(m')^2\), and
  \(m'\Lambda^\ast=\{w\in\mathbb Z^3:w\cdot u\equiv0\bmod m'\}\).
  Unwrap the box, or work with a lifted interval in each axis
  (each interval has length <1 in normalized coordinates).
* Rescale by \(D=\operatorname{diag}((m'|I_i|)^{-1})\).
  In the dual of \(D\Lambda\) a nonzero point is
  \((|I_i|w_i)_i\); its shortest norm is
  \(\gg T^{.006}\). For completeness, in dimension 3 take the
  cross product of two independent shortest vectors of the
  scaled primal lattice and divide by its determinant. This is
  a nonzero dual vector of norm \(O(\lambda_1\lambda_2/\det)\).
  Minkowski's second theorem gives
  \(\lambda_1\lambda_2\lambda_3\ll\det\), hence
  \(\lambda_3\ll T^{-.006}\).
  Three independent vectors of that length span a sublattice
  with covering radius \(O(T^{-.006})\), so the original lattice
  has no larger covering radius. Enlarge and shrink the unit
  box by that amount and partition into Voronoi cells.
  Relative error \(O(T^{-.006})\) follows; the main count is
  \(m'\prod|I_i|\). This is the all-residue orbit for \(m'\).
* Recover true units mod m by Möbius in \(d\mid m\).
  The term \(b=dc\) has orbit modulus \(m'=m/d\) with the same
  normalized box. For \(m'>T^{.24}\) use the last estimate,
  summing relative errors with \(\sum_{d\mid m}m/d\le mT^{o(1)}\).
  For smaller \(m'\) use the total orbit size \(m'\) instead;
  all such errors sum to \(T^{.24+o(1)}\), whereas the required
  main count is \(T^{.29+o(1)}\). The main Möbius sum is
  \(\phi(m)\prod|I_i|\) exactly.

It follows by partitioning into boxes of comparable side at
\(T^{-.02}\) that **every bounded, box-constant signed weight
of zero continuous mean** has normalized average
\(\ll T^{-.006+o(1)}\) on each retained true orbit
(times the bound on the weight). The table of box coefficients
may be selected using the fixed actual word; the estimate is
pointwise and uniform. If a signed expansion of the receiver
produces a zero-mean weight of this form, its entire contribution
therefore loses a fixed power *against the same source's true
stock*. A general actual root Fourier factor may fluctuate below
this box scale, or its box mean may not be zero. Neither may be
replaced by this estimate without a proof. The unsmoothed
four-low-multiplier term is not yet transferred to this class.

## 5. Same true-source Laurent phase with arbitrary hybrid twist

There is also a stronger test for algebraic signed marks. Fix a
bounded degree \(D_0\), set
\(f_x(b)=\sum_{0<|j|\le D_0}C_j(x)b^j\bmod m\), where each
\(C_j(x)\) is a true integer polynomial value of polynomial
height (or that value divided mod m by a true fixed unit).
No product of smooth coefficient weights over primes is assumed.
For the selected words suppose that a nonzero coefficient has
\((m,C_j(x))\le T^\zeta\); the finite-list or menu rule above
makes this an honest same-source selection. For any divisor
\(d\mid m\), any function \(H(b\bmod d)\) with \(|H|\le1\),
and any multiplicative character \(\chi\bmod m\), one has
\[
 \left|\frac1{\phi(m)}
 \sum_{b\bmod m}^{*}H(b\bmod d)\chi(b)e_m(f_x(b))\right|
 \ll T^{o(1)}
       \left(\frac{d\,T^\zeta}{m}\right)^{1/2}.
\]
A bound larger than 1 is of course discarded. Everything may
depend on the true fixed word and its invariant labels; H must
only depend on b through the indicated d residue.

Indeed CRT first splits the d packet, including its arbitrary
H, and all complementary primes. At a prime \(p\nmid d\)
where some coefficient is a unit, the Laurent polynomial is
nonconstant with a pole of order between 1 and \(D_0<p\) at
zero or infinity, so is not additive Artin–Schreier degenerate.
The classical mixed Weil bound on the multiplicative group
is \(O_{D_0}(\sqrt p)\), uniformly in the local character and
in the CRT unit on the exponential. For the untwisted case
see the explicit rational-function criterion and Kloosterman
example in [D. H. J. Polymath, Section 4](https://msp.org/ant/2014/8-9/ant-v8-n9-p.pdf#page=73);
the mixed version is the same rank-one bound (the tame
multiplicative twist cannot remove a wild additive pole).
For the linear-quadratic case with trivial character this is
also the elementary linear and quadratic Gauss-sum bound.
The other primes have product at most \((m,C_j(x))\); using the
trivial bound there, and \(O_{D_0}(1)^{\omega(m)}=T^{o(1)}\),
gives the displayed statement. A uniform coefficient menu
can be summed with the literal total \(\ell^1\) of its phase
weights. There is no assumption that the genuine root- or
difference-digit distributions factorize into local ones.

With \(\eta=.35,\zeta=.24\) and \(d\le T^{.05}\), any one such
nondegenerate marked phase loses at least \(T^{-.03+o(1)}\)
of the genuine equality stock even under an arbitrary bounded
d-packet and arbitrary hybrid multiplicative twist. With a
fixed single coefficient, one can instead impose unit
survival and take \(\zeta=0\). For linear phases alone and
trivial character, exact Ramanujan gives a stronger first
power. The result is an upper for the explicitly marked
term, not a lower comparison of true unmarked energy with
that term. A dense unmarked receiver can have a surviving
constant Laurent coefficient of size one, or use a coupled
b-weight on all complement factors at once; the estimate
does not replace either by mean zero.

## 6. True prefix cofactor readout and its actual Gram

Let the short smooth four-palette factorization on an actual equality
word be \(x_i=d_i u_i\) with positive \(u_i\le U=T^{.0001}\).
Each \(u_i\) and each test-menu member \(t_i\le U\) have prime support
within the same assigned palette for lane i, with the four palettes
disjoint. Use §4's selected word and modulus. Include \(u_1u_2u_3u_4\)
among the finite unit conditions if necessary (it already divides
the root product).

For \(Z_t=\sum_i \sigma_i d_i t_i\), \(\sigma=(1,1,-1,-1)\),
multiplying by \(L_0=\operatorname{lcm}(u_1,\ldots,u_4)\) converts it
into the linear form \(\sum_i \sigma_i (L_0t_i/u_i)x_i\) in the
actual roots. In the equality coordinates \((x_1,x_1-x_3,x_1-x_4)\)
the coefficient vector has norm \(O(U^5)\); the same holds for
\(Z_t-Z_v\). Both are inside the §4 short relation menu, and
multiplication by \(L_0\) preserves all mod-m gcds. There is
no new integer-zero exceptional tuple hidden in the test:
the coefficient vector for \(Z_t\) vanishes identically
precisely if \(t_1/u_1=\cdots=t_4/u_4\), and disjoint prime
palettes force that common positive ratio to equal 1.

Consequently for every actual selected source and arbitrary
probability weights \(\mu_i\) on the genuine short palettes,
\[
 \mathbb E_{b\bmod m}^{*}\prod_i\sum_{t_i}\mu_i(t_i)
                      e_m(\sigma_i b d_i t_i)
    = \prod_i\mu_i(u_i) + O(T^{-.11+o(1)}).
\]
For nonidentity t the actual coefficient vector is nonzero,
has gcd with m at most \(T^{.24}\), and the *exact* linear
Ramanujan bound gives \((m,Z_t)/\phi(m)\).
The error does not multiply the normalized menu size. In particular,
the true cofactor word is identified by an additive unit sideread
without aligning prime phases or treating d as independent of u.

More generally the actual \(t\)-Gram on this same source has
\[
 \mathbb E_b^{*} e_m(b(Z_t-Z_v))=
     \mathbf1_{t-v\in\mathbb Z u}+O(T^{-.11+o(1)})
       \mathbf1_{t-v\notin\mathbb Z u}.
\]
For the degeneracy use the same coefficient cancellation, now with
a signed rational common ratio, and \(\gcd(u_i)=1\) by disjointness,
which makes the ratio an integer. It is an explicit row block,
not generic operator control. On menus \(t_i\) in real intervals
of width strictly smaller than \(u_i\) (all four suffices; one
also rules out each nonzero shift k u), the Gram diagonal is
literal identity. On any such menu the operator error is
\(T^{-.1096+o(1)}\) by the row sum and \(\#\{t\}\le U^4\).
Without this width restriction one must keep the actual integer
translation class in the Gram. The singleton \(u\) is the only
member of the positive test menu with zero scalar \(Z_t\).

This gives an exact-design **positive readout** for the real
cofactor source, even though the tested norm is signed. Summing the
identity only over known true words still presupposes the very
supply one wants to bound. Enlarging to all prefixes d and asserting
the same Gram would be invalid: the short-vector certificates came
from an actual equality \(d u\), not from arbitrary prefixes.
A next independent comparison would bound the squared global
prefix matched-filter score under the *exact* source-valued marks
without introducing a large false-prefix term. Merely having a
near-orthogonal readout on already true sources does not do that.

## 7. Exact global prefix Gram: nonzero off-source part paid

There is an independent actual cross-source payoff, not the
pointwise (one fixed prefix) Gram from §6. Use the same selected
primitive real words/palettes, with one word kept per genuine prefix
row \(d=(d_i)\). The set of such rows is \(\mathcal D\). Work with
finite Cartesian menu \(\mathcal U\), size \(K\le U^4\), containing
all the genuine chosen words' cofactors. Write \(u(d)\) for their
true witness. By §6, covering the real integer zero exceptions
first, \(Z_t(d)=0\) within this menu exactly when \(t=u(d)\).
There is **no** signed Fourier claim for unselected prefix rows.

The complete global Gram of the functions
\((t,\theta)\mapsto e(\theta Z_t(d))\) on the uniform menu and
unit circle is exactly
\[
 G(d,d')=\frac1K\#\{t: Z_t(d)=Z_t(d')\}
        =\frac1K\,\mathbf1_{\{u(d)=u(d')\}}+R(d,d').
\]
Here \(R\) consists precisely of **nonzero real frequency**
coincidences. It is positive semidefinite (it is the Gram after
deleting the literal constant \(\theta\)-frequency in each t),
symmetric, and has nonnegative entries. The same exact identity
holds in a full additive residue bank of modulus \(>4T\);
the unit-prime bank differs only by the exact Ramanujan
renormalization and constant subtraction. In particular this
claim never bounds a signed congruence as though false aliases
were absent at the smaller transversality modulus.

In fact
\[
                       \|R\|_{\ell^2\to\ell^2}\ \le K |S|^2 .
\]
Fix one true row d, and fix one test t. If a matching d′ with a
nonzero score has genuine label v, necessarily \(v\ne t\).
The true target roots \(y_i=d'_i v_i\) then satisfy the **two**
real linear equations
\(\sum\sigma_i y_i=0\) and
\(\sum\sigma_i(t_i/v_i)y_i= Z_t(d)\).
Their coefficient rows are independent: if parallel the ratios
\(t_i/v_i\) agree, and the private palettes force \(t=v\).
Choose an invertible pair of columns; the other two actual
smooth roots uniquely determine that pair. At most \(|S|^2\)
target rows are possible at this (t,v), and each determines its
prefix row. Sum over v and average over t. The displayed norm
follows from the actual row sums and symmetry. No unweighted
class bound was applied to fake or unrestricted stock.

Consequently the only possible eigenvalues of G above this error
scale come from the true label multiplicities: for each label v,
the zero-frequency block eigenvalue is the number of actual
rows with that label divided by K, and all ordered eigenvalues
change by at most \(K|S|^2\). This supplies a precise barrier
to simply using Bessel on the matched readout. The same labels
that make the test signal large create the positive low-rank
piece exactly, and Bessel against the constant t test cannot
remove it. One needs a second comparison estimating the **true
label multiplicities collectively** or an independent matched
carrier sensitized to a relation beyond \(du\)'s existing
equality. Replacing R by zero or prescribing arbitrarily
incoherent blocks cannot address this rank term.

## 8. Transfer to the genuine smooth-gap tilted source without charging the tilt on integer exceptions

The construction also applies **relative to the proper strict
one-score envelope**, not just to the unweighted energy. This
uses a better zero count adapted to the real difference book.
Use the frozen \(\beta=.7498,\beta_0=.7496,\gamma=.29\)
and the existing primitive weighted pair trace
\(\ll K_\gamma T^{\beta_0+o(1)}\) (the actual primitive score
setup in
[strict macromark §8](polylog-friable-energy-strict-macromark.md#8-the-genuine-cross-axis-sector-from-the-full-native-unit-core)).
Take the real nonzero score \(h=x_1-x_3=x_4-x_2\).
Let \(N_h\) be the genuine primitive ordered pair count at h.
In the strict unit comparison any eligible smooth label is
coprime to the roots; after keeping genuinely primitive pairs,
the full smooth part \(h_B\) has this property, so summing label
weights at fixed h loses only \(T^{o(1)}\), and the pair trace
states \(\sum_{h\ne0}h_B^\gamma N_h\ll K_\gamma T^{\beta_0+o(1)}\).
This argument is directly for primitive pair books; it need
not remove physical diagonal comparators artificially.

For any real homogeneous polynomial \(P\) of fixed degree,
not zero on the equality plane, the restricted polynomial
\[
              (a,b)\longmapsto P(a,b,a-h,b+h)
\]
is nonzero for **every** nonzero real h. If it vanished
identically for one such h, homogeneity and scaling a,b,h
would force it to vanish identically for all nonzero h and then
on the equality plane. At a given genuine h the two free roots
range over the two oriented native difference lists, each of
size \(N_h\). The grid root bound therefore gives at most
\(O_{\deg P}(N_h)\) actual zero words there, rather than a
bound by a bare \(T^{2/3}\) to which the maximum tilt would
have to be appended. Thus any menu of size \(T^\nu\) costs at
most \(K_\gamma T^{\beta_0+\nu+o(1)}\) tilted mass on its
integer-zero exceptional words. This remains valid on any
subset of the primitive comparisons with genuine signed
weights dominated in absolute value by the smooth gap tilt.

Take for example \(\nu=.00015+o(1)\) (coefficient vectors up
to \(T^{.00005}\)), so the zero term costs an exponent .74975
relative to the strict envelope. In the outer CRT step
also impose \((m,h)=1\) via §1's finite unit product. Genuine
h is never zero here and has polynomial height; the uniform
subpower unweighted retention proof works with the actual
positive tilted mass of each source word unchanged. Hence the
same CRT selection pays the marked nonlinear or Laurent sector
on the **actual strict excess itself**, rather than on an
unweighted surrogate. With \(\eta=.35,\zeta=.002\) it gives
a T^(-.174+o(1)) single Laurent phase bound without a d-packet,
and the linear exact Ramanujan bound is stronger.
Taking \(U\le T^{.000005}\) places §6's real cofactor mark
coefficient vectors \(O(U^5)\) inside this tighter menu.
The cost in comparison with the unweighted proof is the
smaller short-multiplier range, not a thrown-away genuine
weighted zero. This does not bound \(K_\gamma\): the constant
or true label-count term of the signed receiver survives as
in §7. An independent price for that term, not simply an
unweighted norm improvement elsewhere, is still required.

## 9. Strict weighted cross-prefix Gram with the same label as its only large rank

Keep §8's genuine marked primitive source, and let \(w(d)\) be its
actual subpower dominated positive gap weight on the selected row
(single witness). In the weighted Hilbert space on these rows the
§7 Gram still has the exact kernel decomposition into the same
true label block \(K^{-1}\mathbf1_{u(d)=u(d')}\) and the positive
nonzero-frequency Gram R. Moreover,
\[
  \|R\|_{\ell^2(w)\to\ell^2(w)}
       \ll K\,K_\gamma\,T^{\beta_0+o(1)}.
\]
The kernel acts using the measure w. To prove it, fix source d and
test t, and take target witness v with nonzero matching score, so
\(t\ne v\). Put \(r_i=t_i/v_i\). In the genuine target
coordinates \((a,b,h)=(y_1,y_2,y_1-y_3)\), its tested score is
\[
       (r_1-r_3)a+(r_2-r_4)b+(r_3-r_4)h.
\]
It is never just a function of h when \(t\ne v\): that would
require \(r_1=r_3,\ r_2=r_4\), and each equality is between
rationals from disjoint prime palettes, thus forces both ratios
to be one. At every fixed h the affine score condition on
\((a,b)\) is therefore a nonconstant linear equation, with
at most \(N_h\) actual target rows from the two genuine
difference lists. Sum using the weighted **primitive pair
trace** as in §8, then over the true menu v, and average t.
This is a weighted row bound independent of the reference
source; kernel symmetry and weighted Schur give the claim.
There is no multiplication by the largest gap tilt.

The only potential larger eigenvalues are thus the weighted
actual label totals \(K^{-1}\sum_{d:u(d)=v}w(d)\),
up to the displayed error. With \(U\le T^{.000005}\) the
error exponent is at most .74962 before subpowers and the
factor \(K_\gamma\). This pays the strict **cross-source**
nonzero kernel, not the same-source physical rank.
In particular it does not turn the relative absolute moment
estimate into an absolute bound for the tilt.

## 10. Relative absolute dilation bound with a native mark kept on the physical diagonal

This is a restricted reuse of the independent
[absolute short-dilation comparison](https://github.com/Su-long-ai/math/blob/5f52faacc53126bce99e75193b2af9b452a315b4/notes/polylog-friable-energy-absolute-dilation-gram.md),
not a modification of that branch. It pays a genuinely large-label
sector for which its standalone address estimate would charge the
entire diagonal label menu.

Use primitive true native difference books \((ad,be)\),
\(h=ad-be\ne0\), with actual smooth factors \(a,b\le U\) and
\(d,e\le D\), and fix a smooth label \(S\mid h\) on units.
Choose an additional address modulus \(R\mid S\) in this
book, with \(S/R\le T^\epsilon\). Count two true books with
the same \((h,S,R,ad\bmod R)\), weighted by \(S^\gamma\).
Thus this section only treats those inputs where nearly all
of the **native** label also divides the true crossed score
of the comparison. The physically identical books are allowed.
Write \(T\) for actual outer height (ignore subpower slack in
\(DU\asymp T\)).

As in the independent bound, group the books by the two
multiplier dyads and the dyad of \(g=(a,b)\), and use Cauchy
over the ordered color \((a,b)\) **inside** each such group
at a fixed \((h,S,R,\text{address})\). Its color count is
\(\ll X^{o(1)}(V_1V_2/G)^{1/3}\); grouping before Cauchy
keeps the honest gcd cost when \(G\) is large. In a same-color
comparison,
\[
 d-d'=b_0k,\qquad e-e'=a_0k,\qquad a_0=a/g,\quad b_0=b/g .
\]
The fixed address implies \(R\mid k\), because \(a,b\)
are units at \(R\). For \(k\ne0\), the literal differences
\(n_1=b_0k,n_2=a_0k\) therefore retain \(R b_0\mid n_1\)
and \(R a_0\mid n_2\), respectively. More explicitly, after
replacing \(S^\gamma\) by \(T^{\gamma\epsilon}R^\gamma\),
for each actual same-color pair the number of possible S's
on its actual h and of their addresses is divisor-many.
Similarly the possible R's divide the actual nonzero k.
A pointwise positive enlargement may now drop the native
\(S\)-congruence **in this nonzero term only**. The same
sum using \(R^\gamma\le(n_1)_B^\gamma b_0^{-\gamma}\)
and its reverse, Cauchy over the two difference arrays,
and the genuine weighted difference square count give
\(X^{o(1)}K_\gamma D^\beta U^{1-\gamma}
T^{\gamma\epsilon}\), exactly the nonzero gcd-bin
calculation of the independent comparison.

For \(k=0\), the comparison is one literal book and **still**
has \(S\mid h\ne0\); this mark is not an arbitrary address
on a physical diagonal. Restoring actual products (any
multiple factorizations are divisor-many) pays it by the
primitive tilted pair trace \(X^{o(1)}K_\gamma T^{\beta_0}\).
The color count is at most \(X^{o(1)}U^{2/3}\).
Thus the whole selected receiver is bounded by
\[
 X^{o(1)}K_\gamma
   \bigl(D^\beta U^{1-\gamma}T^{\gamma\epsilon}
         +T^{\beta_0}U^{2/3}\bigr).
\]
The first term needs the higher envelope; the diagonal
does not encode an independent new claim about it.

For example \(U=T^{.00012}\), \(D=T^{.99988}\), and
\(\epsilon=.000005\) give the two exponents .749796674
and .74968 (up to subpowers). Both are strictly below .7498.
There is no upper restriction on the native size of S in
this sector. For \(R=S\) the result reads: if all four
root values are congruent at an arbitrary large strict
native label, the actual tilted receiver pays, diagonals
included. Neither a nonoverlapping crossed label nor the
general large native-label singleton sector has been
manufactured by this calculation; the unmarked target is
not proved.

## 11. Align actual residue histograms across colors: the strict low-spread source

A useful improvement is that §10's **address need not be the same
physical residue across different colors**. At fixed true \(h,S,R\)
and dyad/gcd bin, let each actual color \((a,b)\) independently
embed its genuine residue classes \(ad\bmod R\) into a common
label set by any injective map. The map may use its entire
finite real book list, but must be fixed before making comparisons
and must be applied to both books. Cauchy over colors at fixed
new label then uses only equality of labels inside **one** color;
injectivity gives the same \(R\mid k\) as before. The nonzero
and physical-diagonal proofs are unchanged. The map can be
different for different \(h,S,R\); there is no assumption of
alignment between their actual residue representatives.

Order each color's occupied residue classes by decreasing actual
multiplicity, arbitrarily breaking ties, and assign the common
labels \(1,2,\ldots\) in that order. Suppose some retained actual
substock has at most \(L\) distinct occupied residue classes per
color at each \(h,S\) (take \(R=S\), and drop the high-spread colors
if necessary). This imposes no condition on individual residue
class degree. Cauchy in these L reindexed addresses gives its **whole
strict native comparison** (no crossed residue condition),
at a cost L times the bound of §10:
\[
 X^{o(1)} K_\gamma L
       \bigl(D^\beta U^{1-\gamma}
                     +T^{\beta_0}U^{2/3}\bigr).
\]
The finite dyad/gcd sorting is independent of the rank labels,
so one may first split the total book count by these
logarithmically many bins using ordinary Cauchy. Book weights
with harmless subpower variations may be dominated by the
corresponding actual unweighted counts at the beginning.
Every singleton color is now automatically aligned even if
its physical residue differs from the residue of every other
color. One can also retain only the L most populous classes of
any color, pay their full strict comparison by the same bound,
and treat the complementary books independently.

For \(U=T^{.00028}\), the nonzero and diagonal exponents are
.749788856 and .749786667 before the rank-address cost.
Thus \(L=T^{.000010}\) still pays a genuine power below .7498.
Unlike §10 this also applies to properly crossed words with
**disjoint** native and crossed labels, as long as their parent
native colors occupy few residue classes. It does not assume
that a real high-degree color has a short address list.
In particular a color with many actual singletons in *distinct*
residues is not paid by this bound. The unpaid sector after
discarding the paid low-spread books is the genuinely diffuse
native color tail on the same large marked h; using a common
relabelling *per pair* or silently bounding its support by L
would invalidate the calculation.

## 12. Forced true same-color dispersion on the native marked modulus

The previous bounds also give a concrete contrapositive supply for a
genuine strict excess, without choosing an external random modulus.
Use \(U=T^{.00028}\) and allow any \(R\mid S\) with \(S/R\le T^{.00001}\).
At each actual \((h,S)\) and fixed dyad/gcd bin, let \(b_c\) be the
true count of books in its ordered color c, \(B=\sum_c b_c\), and
\[
 A(h,S)=\max_{R\mid S,\ S/R\le T^{.00001}}
          \sum_c \max_{r\bmod R}\#\{\text{true c-books with }x=r\bmod R\}.
\]
At each row choose the maximizing R and align just the heaviest
genuine class of each c as in §11. Such R may depend on \((h,S)\)
and the bin. §10 applies with this selection: distinct R labels
on any retained real input were already divisor-many, and
the physical diagonal still keeps the original native S.
Consequently
\[
 \sum_{h,S}S^\gamma A(h,S)^2
          \ll X^{o(1)}K_\gamma T^{.749792}.
\]
The exponent .749792 is a slightly slack upper for .749791756,
the first exponent of §10 for this U and epsilon; the diagonal
obeys it as well.

In a bin carrying true tilted mass
\(\sum_{h,S}S^\gamma B^2\ge K_\gamma T^{.749799-o(1)}\),
the rows with \(A>T^{-.000002}B\) have only
\(T^{-.000003+o(1)}\) of that mass. Such a bin follows up to
subpowers from a true near-extremizer at this height and the
dyad/gcd partition; the assertion does not supply a
near-extremizer if none exists. On every remaining actual row,
choose one common color with probability \(b_c/B\), then sample
a fixed number of actual books independently within that same
color. For any eligible R and each pair of draws, the
probability their first roots coincide mod R is at most
\(\sum_c(b_c/B)(\max_r b_{c,r}/b_c)\le T^{-.000002}\).
One can union over all eligible true divisors R at only a
subpower cost. This conclusion pairs actual books with the
same h,S and cofactor color, but never moves one book to an
invented address.

The same argument gives a genuine finite short-relation
avoidance. For up to eight books in the common color and any
nonzero integer coefficient vector of height \(T^{.0000001}\),
condition on all but one draw with nonzero coefficient a.
If a congruence is possible mod a divisor \(R\mid S\)
with \(S/R\le T^{.000005}\), it puts that draw in a single
physical class mod \(R/(R,a)\); this is an eligible modulus
above because \((R,a)\le |a|\). The probability bound just
proved applies to that class even if its location depends on
all other draws. Union over the coefficient menu costs at
most \(T^{.0000008+o(1)}\), leaving a fixed power.
Thus almost every genuine sampled tuple avoids every such
nonzero homogeneous integer relation modulo every such R.
The same holds in the first normalized root coordinates:
a fixed common color's multiplier of that coordinate is a unit at S.

If S is squarefree, for any of these relations the actual
good-prime product in S upon which it is nonzero exceeds
\(T^{.000005}\) (otherwise its gcd with S contains an
excluded divisor). A fixed finite list of J such relations
therefore admits disjoint true prime packets each of size
\(T^{.000005/(2J)+o(1)}\) from the corresponding good-prime
sets: choose greedily, and the previously removed product is
at most \(T^{.000005/2+o(1)}\). Individual primes are
subpower-sized. This is a local nondegeneracy **supply** on
the true native mark; it can be combined with a completed
signed kernel only if that kernel's variables and lower
transfer use these actual same-color books. It is not a signed
four-factor bound and does not yet remove the coherent native
rank term.

## 13. A native signed moment consequence (not a constant-mode comparison)

For a good true row from §12, let \(\mu_c\) be the normalized
actual first-root distribution in color c. If \(F_c\) is any
fixed bounded weight of magnitude at most 1 on this actual
book list, set
\(U_c(a)=\int F_c(x)e_R(ax)\,d\mu_c(x)\).
For any fixed \(1\le k\le4\) and any divisor \(R\mid S\)
with \(S/R\le T^{.000001}\),
\[
 \mathbb E_{c\sim b_c/B}\ \mathbb E_{a\bmod R}^{*}
                        |U_c(a)|^{2k}\ll T^{-.000002+o(1)}.
\]
Indeed expand the signed \(2k\)-fold product on independent
actual books of the common color, then evaluate the complete
unit average by the *literal* Ramanujan sum at their signed
linear combination \(Z\) of first roots. For the fixed
coefficient vector in this expansion, the probability of
\(g=(S,Z)\ge S/T^{.000005}\) is
\(T^{-.000002+o(1)}\) by the §12 conditional residue bound
and the divisor-many eligible g choices. On the other tuples
\((R,Z)\le g\le R T^{-.000004}\); hence the exact normalized
Ramanujan absolute is \(T^{-.000004+o(1)}\).
The original dependent color law and literal Fourier
coefficients are maintained throughout. Jensen gives the
same bound for the full normalized primitive h-row after
mixing colors with their actual weights. This yields a
genuine **energy-weighted signed angular moment on the
near-full native labels** (the bad rows have already lost a
fixed power of the true excess).

Two transfers are still missing. First the protected native
common-frequency diagonal of the original strict comparison
has \(Z=0\) identically by its own equality; it cannot be
replaced by independent first-root draws from this lemma.
Second choosing a subpower divisor Q of S at random doesn't
automatically give a power \(Q^{-c}\) at the small label:
a fixed positive fraction of separating primes yields only
\(\exp(-\Omega(\omega(Q)))\) for the event of choosing
none of them, which is \(Q^{-o(1)}\) at the top-prime scale.
Thus the present power improvement is genuinely on full
or near-full native labels and is not an asserted completion
of the subpower-label full-angle route.

## 14. Exact coupling to twisted full angles and the remaining rank deficit

For a fixed true \(S\), and a fixed real stock with weights and a
multiplicative twist \(\chi\bmod S\), let
\(F_a(\theta)=\sum_x w_x\chi(x)e((\theta+a/S)x)\).
The \(h\)-Fourier coefficient of \(F_a\overline F_c\) when
\(S\mid h\) is exactly
\[
     e_S(ah)\sum_{x-y=h}w_x\overline w_y\,e_S((a-c)y),
\]
on actual unit roots; \(\chi(x)\bar\chi(y)=1\). Thus the same
native signed-row moment in §13 controls precisely the
nonprincipal side-frequency part on the selected actual
rows (if a source-specific color or primitive mask is
needed it must be kept at the Fourier-coefficient level;
it is not necessarily the product of two fixed root sums).
There is no different h and no multiset reinterpretation.

For the unmasked true stock, projecting \(F_a\overline F_c\)
onto the \(S\)-multiple h harmonics gives the matrix
\(S^{-1}\sum_{j\bmod S}F(\theta+j/S)F(\theta+j/S)^*\).
It is circulant, with eigenvalues
\(S\left|\sum_{x\equiv r\bmod S}w_x\chi(x)e(\theta x)\right|^2\).
The common diagonal retains the whole native energy. The
generic rank upper is the number \(J\) of actual occupied
root residues; Hilbert--Schmidt lower only forces a
normalized side-frequency mass \(\ge J^{-1}\) times the
unmasked native diagonal mass (before subtracting the
common diagonal additive frequency). The gain established
here is much smaller than \(J^{-1}\) would require for a
contradiction when \(J=T^{1/3+o(1)}\).
Moreover the §13 estimate itself is on the good selected
genuine h rows and primitive differences \(a-c\); one
must not insert it directly as a bound for all entries of
this unmasked matrix. A useful next independent comparison
would have to preserve the h-selection and achieve a
much smaller actual effective rank, or transfer every
retained diagonal mode into a nonprincipal signed carrier
with a genuine lower. Rank-one at each unprojected angle
or completion on an arbitrary generic block doesn't
provide that step.
