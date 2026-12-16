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

The receiver supplies a modulus with almost all original equality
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
