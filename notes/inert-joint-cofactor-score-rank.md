# Same-prime joint score/cofactor filters: diagonal rigidity and the opposite sign

For positive actual roots and the pure cubic write
\[
h=x-y,\qquad s=x+y,\qquad C=x^2+xy+y^2=(h^2+3s^2)/4,\qquad V=hC.
\]
The following is a restriction on one proposed rank-two detector for the
scalar eighth moment. It is not a rank-two inverse, nor an energy upper.

## 1. Same-cofactor joint equality is an endpoint condition

Let \(p\equiv2\pmod3\) be an odd prime. The form \(C\) has no nonzero
isotropic vector over \(\mathbb F_p\): otherwise there would be a nontrivial
cube root of unity, by setting \(x/y\) in \(z^2+z+1\). With
\(C_1=C_2\ne0\) and \(V_1=V_2\) in this field, one has
\(h_1=h_2\) and \(s_1^2=s_2^2\). Hence the two ordered residue pairs are
either identical or related by \((x,y)\mapsto(-y,-x)\). Opposite scores
with equal cofactors have the same conclusion after reversing the second
chord. This is exactly what any two independent linear congruences on the
*same joint difference* \((V_1-V_2,C_1-C_2)\) impose; their coefficients
may be bank-dependent, provided their determinant is nonzero modulo \(p\).

This observation is strong at a dominant prime, and it can be made for a
fixed input set. Let \(A\subset[1,M]\), \(n=|A|\), \(M\le n^{O(1)}\),
and let \(p\) range over inert primes in \([P,2P]\) with
\(P\asymp n^{1+\kappa}\), \(\kappa>0\) fixed. Count all actual bad root
pairs \(x,y\) with \(x\ne y\) and \(p\mid x-y\) or \(p\mid x+y\),
and all roots with \(p\mid x\). Each fixed nonzero integer
\(x-y,x+y,x\) admits only \(O(1)\) primes in that range. The mean bad
count is \(O(n^2\log P/P)\) using the prime number theorem in the
fixed progression. Except for an \(O(n^{-\kappa/2})\) fraction of those
primes, delete the incidence endpoints of the bad count, at cost
\(O(n^{1-\kappa/2}\log n)\) roots. The retained set (which can depend on
\(p\)) has nonzero residues distinct even up to sign. On this retained set,
every rank-two same-cofactor joint equality is *exactly* a repeated
actual pair, with the orientation chosen as above. This conclusion
applies before the other four actual roots, exact scalar integration,
or any independent auxiliary \(q\)-rows are imposed. If \(A\) is
extremal for \(T_8(A)/|A|^5\), the deletion retains
\(T_8(B)=(1-o(1))T_8(A)\) by Minkowski and extremality applied to
\(A\setminus B\).

In particular a conjugate square of an actual two-label chord sum, with
two independent same-prime phases on its joint difference, cannot obtain
four distinct inner roots in this retained dominant-prime regime.
This is a support obstruction, not a shortage of diagonal estimates.
It does not cover two different primes testing different individual
labels, higher-order tests mixing more than two chords, or two
coefficients with determinant zero modulo the test prime.

## 2. Changing the cofactor sign genuinely changes the support

For \(C_1=-C_2\ne0\) and \(V_1=-V_2\) one instead gets
\[
 h_1=h_2=h,\qquad s_1^2+s_2^2=-2h^2/3.\tag{1}
\]
If the score sign is equal instead, reverse one chord first. For each
\(h\ne0\), (1) has \(p-\chi_p(-1)\) solutions, where \(\chi_p\)
is the quadratic character. Indeed for nonzero \(N\), counting
\(u^2-v^2=N\) by \((u-v)(u+v)=N\) gives
\(\sum_u\chi_p(u^2-N)=-1\), hence the stated norm-row count.
Vanishing endpoints and the pairwise signed aliases among
\((s_1+h)/2,(s_1-h)/2,(s_2+h)/2,(s_2-h)/2\) cut out only
finitely many affine lines in \((s_1,s_2)\), with at most two points per
line. The conic is nonsingular and irreducible even geometrically
because its projective diagonal rank is three. The within-pair
equalities are already impossible for \(h\ne0\).
Thus there are \((p-1)(p+O(1))\) valid four-root residue tuples with
no sign aliases and both scores units. On a signed-injective actual
root set at most one second actual oriented chord can partner a
given chord in (1): the two candidate signs for its center would
give negative-swapped endpoint residues. This last statement is a
pointwise cap, not the expected power-saved joint mean over primes.

This sign reversal is not itself a positive square. For a fixed
\(p\), a bank supported on the opposite-label relation is a sum of
transpositions of two distinct label cells (either simultaneous
\((-V,-C)\) or just \((V,-C)\)). The nonzero \(2\times2\) block
with zero diagonal and both off-diagonal entries one has eigenvalues
\(1,-1\). Any PSD replacement keeping a weight \(w\ne0\) on this
off-diagonal entry requires diagonal weights with product at least
\(|w|^2\). This rules out a positive semidefinite *label kernel*
supported only on the opposite-label pairs. It does not rule out
a signed/centered prime mean exploiting the actual cubic phases.

### No two dominant primes on the same nonzero gap discrepancy

With the opposite score orientation in (1), all simultaneous mark
moduli divide the same gap discrepancy \(h_1-h_2\) (provided the
cofactors are units at the marked primes). In fact, if the test is
lifted to a modulus \(m\) with \(C_1,C_2\) invertible modulo \(m\), then
\[
 m\mid C_1+C_2,\ V_1+V_2\quad\Longrightarrow\quad m\mid h_1-h_2,
\]
by \(V_1+V_2=h_1(C_1+C_2)+(h_2-h_1)C_2\).
For actual roots in \([1,M]\) and \(h_1-h_2\ne0\), any such product
modulus is at most \(2M\). In particular, if \(M\asymp n^2\) and
\(p\asymp n^{1+\kappa}\), this rank-two mark cannot hold modulo \(p^2\);
the same actual ordered tuple cannot support the mark at two distinct
primes of this dominant size either. Thus at least one of the two
marked integers \(C_1+C_2\) and \(V_1+V_2\) must have exact
\(p\)-adic valuation one. This conclusion concerns a *fixed
orientation* and actual tuple, not correlations of different tuples
from the same input set. For equal modular scores use the identical
statement after reversing the oriented second chord.

## 3. Actual witnesses, not just residue solutions

### Height linear in the test prime (with ordinary pair-sum symmetry)

Take \(p\equiv17\pmod{156}\), excluding finitely many small primes,
and define integer offsets
\[
 a=13+29p,\quad b=11+29p,\quad c=1-p,\quad d=17+41p.
\]
Then \((c,d)=(20a-21b,21a+20b)/29\) so \(a^2+b^2=c^2+d^2\).
Take an integer \(z\gg p\) with \((z+6)^2\equiv-13\pmod p\).
Such a residue exists by quadratic reciprocity: \(-13\) is a square
modulo 17 and its quadratic character is periodic in the prime
modulo 52. Dirichlet gives infinitely many such primes.
The two lists \((z\pm a,z\pm b)\) and \((z\pm c,z\pm d)\) have
equal cube sums for **every** shift \(z\), by expansion. The inner
chords \((z+a,z+c)\), \((z+b,z-c)\) have lengths
\(12+30p,12+28p\), distinct as integers but equal modulo \(p\).
Their cofactor sum is \(6[(z+6)^2+13]\) modulo \(p\).
Their scores are consequently opposite and nonzero modulo \(p\).
The eight offsets modulo \(p\) are \(\pm13,\pm11,\pm1,\pm17\).
An equality up to sign or a zero residue can occur for only finitely many
\(p\): a difference is a fixed nonzero integer, while a sum or a zero
would make \(z\) a specified rational number from a fixed finite list,
contradicting \((z+6)^2+13=0\) over \(\mathbb R\) and hence limiting
\(p\) to divisors of fixed nonzero numerators. Roots may all be at
scale \(p\) by choosing \(z\) in a prescribed interval of width \(p\).
The symmetry does nevertheless supply equal sums of a two-root subset
on each side. This witness does not evade that usual exact exclusion.

### A secant witness with nonzero exact ordinary defect and no opposite pair-sums

Use the positive ordered seed
\[
 R_+=(24,29,1,2),\qquad R_-=(11,16,3,32).
\]
Directly these have equal cube sums, ordinary defect \(-6\), and disjoint
sets of two-element sums between the two sides in each power \(1,2,3\).
Their signed chord lengths by index are \((13,13,-2,-30)\).
Set \(D_+=(r,t,u,v)\) and \(D_-=(t,r,u,v)\), so \(D\) is another
exact point on the homogeneous cubic \(F=\sum_+ X_i^3-\sum_- X_i^3\).
The actual integral secant point is
\[
 W=BR-AD,\quad
 A=320r+720t-8u-1020v,\quad B=8r^2+18t^2-2u^2-30v^2,
\]
as \(F(sR+t'D)=3st'(sA+t'B)\).

For any sufficiently large prime \(p\equiv185\pmod{366}\), it is
inert and \((-183/p)=1\): \((-3/p)=-1\), while
\((61/p)=(2/61)=-1\). Thus choose \(\sigma\) with
\(6(\sigma-20)^2+122=0\) modulo \(p\), and take \(r=t=1\) there.
Prescribe \(A/B=\sigma\). In coordinates \(T=\sigma u,U=\sigma v\),
the required conic is exactly
\[
 2(T-2)^2+30(U-17)^2=-6752/3 .
\]
The computation uses \(A=1040-8u-1020v\), \(B=26-2u^2-30v^2\)
at the specified residues and \(6\sigma^2-240\sigma+2522=0\).
The conic is nonsingular for all sufficiently large primes and has
\(p+O(1)\) solutions, by the same quadratic-character argument.
The condition \(B=0\) on it forces the actual line
\(1040\sigma-8T-1020U=0\); drop this line.
The eight normalized residues \(W/B\) are
\[
 (24-\sigma,29-\sigma,1-T,2-U;   11-\sigma,16-\sigma,3-T,32-U).
\]
The four inner residues have no zeros or sign aliases apart from
at finitely many fixed primes, since \(6(\sigma-20)^2+122\)
has no rational roots. All further forbidden equalities
or zeros are either nonzero constant differences or genuine affine
lines in \((T,U)\), so exclude only \(O(1)\) further points.
The first two chord lengths of \(W/B\) are both 13 in the field,
and their cofactor sum is \(6(\sigma-20)^2+122=0\). This proves
the desired opposite unit scores and cofactors, also for \(W\)
itself since \(B\) is a unit.

Take integral representatives \((r,t,u,v)\) in the prescribed classes
within \(p\) of \(Kp\cdot(1,2,220,0)\), where \(K\) is a fixed
sufficiently large integer. The linear form \(A\) vanishes at the
center of this box, so \(A=O(p)\); the quadratic form \(B\) is
negative of size \(K^2p^2\). Thus \(W/B=R-(A/B)D\) is uniformly
as close to \(R\) as desired by choosing \(K\) large. Changing the
overall sign of \(W\) gives positive integral roots of height
\(O_K(p^2)\). All eight are distinct; all pair gaps are comparable to
the height and no two opposite two-root sums for powers \(1,2,3\)
agree, by the strict seed inequalities preserved under this small
perturbation. The exact full ordinary defect of \(W\) is \(-6B\).
The two exact normalized-orientation inner lengths of \(W\) differ by
\(-2A(r-t)\ne0\): \(A\ne0\) as \(A/B=\sigma\ne0\pmod p\) and
\(r\ne t\) by the real box. Finally the exact inner cubic subtotal
is nonzero by continuity from the seed (or by monotonicity for its
positive signed chords after the overall sign correction).
Dirichlet again gives infinitely many eligible primes. No count of
near-maximal mass, small pairwise score gcds, or a simultaneous
large set across growing prime bands follows.

## 4. Higher-order positive phases do obtain genuine rank two

The obstruction in §1 is specific to the joint difference of
**two** chords. The following detector tests four chords yet keeps
both independent conditions on actual labels. In this section
suppose \(M\le n^{O(1)}\), \(T=T_8(A)\ge n^{5+\delta}\), with
\(\delta>0\) fixed, and put
\[
 G(\alpha,\beta)=\sum_{x,y\in A}e(\alpha V(x,y)+\beta C(x,y)),
 \qquad F(\alpha)=\sum_{x\in A}e(\alpha x^3).
\]
Then \(G(\alpha,0)=|F(\alpha)|^2\). Average
\[
 \int_{\mathbb T}|G(\alpha,\beta)|^2
                     |G(\alpha,\gamma)|^2\,d\alpha
\]
over \(\beta\in p^{-1}\mathbb Z/\mathbb Z\) and
\(\gamma\in q^{-1}\mathbb Z/\mathbb Z\); one may take \(p=q\), with
the two phase variables still independent. Pointwise positivity of
the product and its \((0,0)\) term give a lower \(T/(pq)\). All
the integrated coefficients are nonnegative actual counts. For the
ordered four chords they impose
\[
 \ell=V_1-V_2=V_4-V_3,qquad
 D_1=C_1-C_2=0\pmod p,\qquad D_2=C_3-C_4=0\pmod q .
\]
In original root signs the first block is positive at
\(x_1,y_2\) and negative at \(y_1,x_2\); the second block is
positive at \(x_3,y_4\) and negative at \(y_3,x_4\).

The following branch removals make the detector genuine:

* \(\ell=0\) costs \(T_4(A)^2\ll_\eta M^\eta n^4\), even without
  the modular marks. If \(\ell\ne0\) and \(D_1=0\) exactly, the first
  block has a common nonzero cofactor \(C\) dividing its fixed
  \(\ell=(h_1-h_2)C\). Fix the other four actual roots, choose \(C\)
  by divisors, and use the definite binary norm row
  \(4C=(2x+y)^2+3y^2\) for each of the remaining two pairs.
  This again costs \(O_\eta(M^\eta n^4)\); the same applies to exact
  \(D_2=0\).
* Call a scalar collision repeated if any two of its eight root
  positions agree. Opposite-sign repeats have total at most
  \(O(nT_6)\), and \(T_6\le\sqrt{T_4T}\) by Cauchy--Schwarz.
  For a same-sign repeat, orthogonality and Hölder bound the total
  for that position pair by
  \[
    \int |F(2\alpha)|\,|F(\alpha)|^6
      \le \|F\|_8\|F\|_{48/7}^{6}
      \le \|F\|_4\|F\|_8^6 .
  \]
  The last step is interpolation, since
  \(7/48=(1/6)/4+(5/6)/8\), and the first uses invariance of Haar
  measure under doubling. Using \(T_4\ll M^\eta n^2\) and
  \(T\le n^4T_4\), both repeat costs are
  \(O_\eta(M^\eta n^2\sqrt T)\).
* With both \(D_i\ne0\), the repeat bound is paid only once up to a
  constant when summed over tests: polynomial-height nonzero
  integers \(D_1,D_2\) admit only boundedly many prime factors in
  any fixed polynomial ranges \(p\asymp P=n^a,q\asymp Q=n^b\),
  \(a,b>0\). No roots or labels are resampled between primes.

Consequently at almost all prime pairs in these ranges, with
a fixed power margin \(a+b<1+\delta\), there are
\(\gg T/(pq)\) genuine eight-distinct collisions satisfying the
display with \(\ell D_1D_2\ne0\). The exact-zero error is
\(M^\eta n^4=o(T/(PQ))\) *per pair*. Summing the lower over the
\(\asymp PQ/(\log P\log Q)\) test pairs gives
\(\gg T/(\log P\log Q)\), compared with the aggregate repeat
error above. Markov's inequality yields a power-small exceptional
fraction. One may restrict both prime ranges to inert primes.
For \(p=q\asymp P\) the per-test lower is \(T/P^2\) and the
summed lower becomes \(\gg T/(P\log P)\); the same repeat bound is
negligible provided \(P\le n^{(1+\delta)/2-\epsilon}\) with fixed
\(\epsilon>0\). This gives true same-prime rank two at
\(p>n^{1/2}\), with a power margin, where the two phases control
different actual blocks. **It does not force \(p\nmid\ell\) or
\(q\nmid\ell\)**. The two marked cofactor differences being actual
nonzero integers is not a supplied small list of their values.

### Variant: joint total cofactor and total gap

The same-chord sum with a third phase,
\[
 G_3(\alpha,\beta,\gamma)
 =\sum_{x,y\in A}e(\alpha V+\beta C+\gamma h),
\]
provides another genuinely rank-two detector at smaller primes.
Average \(\int |G_3(\alpha,\beta,\gamma)|^4\,d\alpha\) in the two
independent \(p\)-grids. The lower is \(T/p^2\); with the first
two chords from \(G_3\) and the last two from its conjugate the
three constraints are
\[
 V_1+V_2=V_3+V_4,\qquad
 K=C_1+C_2-C_3-C_4\equiv0\pmod p,\qquad
 H=h_1+h_2-h_3-h_4\equiv0\pmod p .
\]
Here the original positive roots are \((x_1,x_2,y_3,y_4)\) and
the negative roots are \((y_1,y_2,x_3,x_4)\), so \(H\) is their
ordinary defect. Exact joint zero \(K=H=0\) costs
\(O_\eta(M^\eta n^4)\) by the
[divisor-size two-chord joint row](cofactor-score-psd-and-signed-banks.md#a-separate-joint-two-chord-representation-cut):
given the true cofactor sum, gap sum and score, the product of the
gap and cofactor differences is specified, and either zero-product
branch is a definite norm count. Exact \(K=0\) alone costs
\(O_\eta(M^\eta n^5)\) by the two-label row in the same note, and
exact \(H=0\) alone by the fixed ordinary defect bound.
Outside exact joint zero, every tuple in either single exact-zero
branch, or with a repeat, can contribute to only \(O(1)\) primes
in \(p\asymp P=n^a\), since \((K,H)\ne(0,0)\) has a nonzero
polynomial-height coordinate. For \(a<\min(\delta,(1+\delta)/2)\)
with a fixed power margin, the lower summed over primes
\(\gg T/(P\log P)\) exceeds \(M^\eta n^5\) and the per-prime lower
exceeds the exact joint-zero cost. Thus at almost all such primes
one can require both exact labels nonzero and all eight roots
distinct. This does not follow from pairwise joint-label equality,
and it does not produce dominant-prime labels.
