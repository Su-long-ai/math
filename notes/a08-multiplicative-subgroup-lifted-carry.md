# A08: multiplicative-subgroup lifted-carry stress test and affine p-adic depth barrier

Status: **PROVED exact finite stress tests + exact structural no-go for the square-product affine architecture.**

This update absorbs the current cross-workstream frontier:

- A02 reduces a fixed carry \(t=pL\) to one of three lifted targets
  \[
  Z_x-Z_y-Z_z+Z_w=(mp,L-m),\qquad m\in\{-1,0,1\}.
  \]
  A superlinear counterexample must give one fixed target more than \(n^{1+o(1)}\) distinct folded horizontal differences.
- A01's current bad cell has \(n^{1+\delta/2-o(1)}\) active rows, each of size at most \(n^{\delta/4+o(1)}\), while the row-labelled derivative-potential union is mutual-Sidon. Reciprocal \(1/N_g\) normalization remains essential.
- Main's carry-cycle no-go rules out cancellation from the first-prime carry alone.
- A07 leaves only \(e=v_p(t)=1\) with small pair-sum gcd as the potentially large projective-slope branch; depths \(e=2,3\) are already projectively dispersed.

The goal here is to test whether structured parameter sets can make the existing critical-height affine obstruction asynchronous enough to exceed the linear row scale.

## 1. Multiplicative-subgroup parameter sets

Keep the exact A08.17 direction and base:
\[
v=(289,78,2809,2808),\qquad
A_0=(5661696,10893168,54336,2808),
\]
\[
C_0=F(A_0)=-1111111014653925143040,
\]
where \(F(x,y,z,w)=x^3-y^3-z^3+w^3\).

For a prime \(p\equiv2\pmod3\), let \(H\le\mathbf F_p^\times\) have order \(q\), and form
\[
\mathcal A_{p,H}
=
\{pA_{0,i}+v_i r:\ i=0,1,2,3,\ r\in H\}.
\tag{1}
\]
The four cosets \(v_iH\) are pairwise disjoint in the examples below. Thus all \(4q\) physical roots have distinct residues modulo \(p\), and the cube-score map is injective on them.

For every \(r\in H\),
\[
F(pA_0+rv)=p^3C_0.
\tag{2}
\]
The subgroup parameter set tests whether multiplicative structure can create many asynchronous carries while retaining tiny score rows.

## 2. Exact full-strip audit

The main certificate uses
\[
p=19181,\qquad q=137,\qquad H=\langle7049\rangle.
\]
Here \(p\) is prime, \(p\equiv2\pmod3\), \(q\mid p-1\), and the four cosets \(v_iH\) are pairwise disjoint.

The root set has
\[
n=4q=548,\qquad M=208943333976,
\]
so \(p\asymp q^2\asymp n^2\) and \(M\asymp n^2\) with a fixed absolute constant.

Using all \(n(n-1)=299756\) ordered physical chords:

- all \(p-1=19180\) nonzero score rows occur;
- exact row sizes \(N_g\) range from \(7\) to \(23\);
- there are \(1146966\) nonzero exact carries with at least one row witness;
- the maximum active-row support is exactly \(n=548\), attained at \(t_0=p^3C_0\) and \(-t_0\);
- every other exact carry has support at most \(4\).

For \(t_0\), every one of the \(548\) active rows has a four-distinct-root witness. Selecting one witness per row gives \(548\) distinct exact gap pairs \((j,j')\), \(137\) distinct ordinary defects \(h=j-j'\) (each occurring four times), and no vanishing first-prime generic quantity among \(j,j',h,q,R,\Delta,\Omega\), the exceptional-slope numerator, and the row residue.

Thus this is a critical-height, tiny-row, generic, multiplicatively structured model that saturates the linear row bound exactly, but does not exceed it.

### A02 lifted-target split

For the \(548\) selected witnesses, the folding parameter
\[
m=\varepsilon_{zw}-\varepsilon_{xy}
\]
has the exact distribution
\[
\boxed{m=0:\ 372,\qquad m=1:\ 92,\qquad m=-1:\ 84.}
\]
The largest one of A02's three fixed lifted targets has support \(372\), still \(\asymp n\), not superlinear.

### Exact normalized energy

Using actual chord multiplicities and reciprocal row weights,
\[
\boxed{
\sum_{t\ne0}W_p(t)^2
=
\frac{18814298084976986983}
{23588783494444762643073024}
}
\]
and numerically
\[
7.975950980858261\times10^{-7}
=
0.23952099833556592\,n^{-2}.
\]
The common affine level itself has
\[
\boxed{W_p(t_0)=\frac9{88502},\qquad
nW_p(t_0)=0.05572755417956656.}
\]
So even though active-row support reaches \(n\) with tiny rows, normalized energy remains one full factor below the \(n^{-1}\) target.

## 3. Larger subgroup checks

The same exact support audit was repeated for two larger primes:

| \(p\) | subgroup order \(q\) | \(n=4q\) | nonzero rows | exact row-size range | \(\max_tR_p(t)\) | largest support off \(\pm t_0\) |
|---:|---:|---:|---:|---:|---:|---:|
| 19181 | 137 | 548 | 19180 | 7–23 | 548 | 4 |
| 43889 | 211 | 844 | 43888 | 8–26 | 844 | 4 |
| 93329 | 307 | 1228 | 93328 | 5–28 | 1228 | 4 |

For all three, \(R_p(\pm t_0)=n\), and every other carry has support at most \(4\). These are finite exact audits, not a claim that such primes and subgroup orders exist in an infinite sequence.

## 4. Additively structured cube-image stress test

The subgroup model makes the cube image of the parameter set multiplicatively structured. I also tested the opposite extreme.

Take \(p=10007\), let \(R\) be the inverse-cube image of \(\{1,\ldots,100\}\subset\mathbf F_p\), and greedily delete parameter collisions between the four role cosets. This leaves \(98\) parameters and \(n=392\) physical roots.

The exact audit gives:

- \(10006\) nonzero score rows;
- exact row sizes \(4\)–\(161\);
- \(1102618\) nonzero carries;
- \(\max_tR_p(t)=390\), attained at \(\pm t_0\);
- every other carry has support at most \(8\);
- all \(390\) common-level rows have four-distinct witnesses, \(390\) distinct gap pairs, and \(98\) distinct ordinary defects;
- all checked first-prime generic quantities are nonzero.

This is the complementary regime: the parameter cube image is interval-like, and score rows become much larger, but active-row support is still only linear. It does not meet A01's tiny-row bad-cell hypothesis.

## 5. Structural reason the affine tests cannot reach A07's hardest p-adic branch

For this square-product direction, the polar base-point equations from A08.15 have two rational components. Their discriminant factorization is
\[
-474552(3031u-23075935)(7807u+44811977).
\]
The two components are the planes spanned respectively by
\[
(A_0,v)\quad\text{and}\quad(B_1,v),
\]
where a positive representative of the second plane is
\[
B_1=(89375114,156,761941946,761538024),
\]
with
\[
C_1=F(B_1)=10795878628160705404416.
\]

On these two planes the cubic form restricts exactly to
\[
\boxed{
F(sA_0+rv)=s^3C_0,\qquad
F(sB_1+rv)=s^3C_1.
}
\tag{3}
\]
This follows by expansion and the two polar identities: the mixed \(s^2r\), \(sr^2\), and \(r^3\) coefficients vanish.

Consequently, for every prime \(p\nmid C_0C_1\), every nonzero level produced by either square-product affine component has
\[
v_p(F)=3v_p(s).
\]
Its first-prime valuation is therefore either \(0\) or a multiple of \(3\). In particular, it cannot realize \(v_p(t)=1\) or \(2\) for any sufficiently large prime outside the fixed finite divisor set of \(C_0C_1\).

All subgroup examples above are consequently depth-three examples:
\[
v_p(t_0)=3.
\]
Changing the parameter set from an interval to a subgroup, or to an inverse-cube interval, cannot expose A07's only potentially dangerous depth-one branch. The obstruction is in the affine architecture itself, not in the parameter set.

## 6. Updated A08 frontier

The following approaches are now exhausted for the current affine taxicab plane:

1. interval parameter sets;
2. multiplicative-subgroup parameter sets with tiny rows;
3. cube-image intervals with large rows;
4. finite unions of a few multiplicative cosets (a three-coset test at \(p=2969\) also gave only linear support);
5. re-pairing the same synchronous parameter;
6. trying to reach p-adic depth one by changing only the parameter set.

The next counterexample search must change the root architecture, not merely the parameter set. The most discriminating target is:

> Construct a critical-height \(M\asymp n^2\) non-affine fixed-level family with a genuine first prime \(p\mid t\), \(v_p(t)=1\), small pair-sum gcd, globally injective root scores, and \(n^{1+\epsilon}\) distinct folded horizontal differences for one fixed lifted target.

If that cannot be done, the next useful replacement is a theorem showing that the non-cocyclic quotient lift on the A02 strip has at most \(n^{1+o(1)}\) distinct horizontal differences in the depth-one, small-gcd branch.

Regressions:
- experiments/a08_multiplicative_subgroup_lifted_carry.py
- experiments/a08_inverse_cube_interval_lifted_carry.py
