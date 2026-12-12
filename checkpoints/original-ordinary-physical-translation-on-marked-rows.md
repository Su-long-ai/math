# One ordinary physical translation on the same weighted integer ledger

**Proved dispersion; not the unrestricted moment theorem.** We translate
one specified root, or a whole prescribed binary block, just once by an
ordinary integer. The score is evaluated at the translated arguments,
while the inventory, prime, exact equalities, and weights are those of
the original octets. No translated argument is presumed to belong to
the input. The sign of an arbitrary existing weight is retained: the
estimate even sums absolute values over individual original sources.
It does **not** follow that the untranslated central signal is small.

## 1. Statement

Let \(f(x)=a x^3+b x^2+c x+e\) be fixed integral, \(a\ne0\),
\(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), and \(M=n^{O(1)}\).
Write \(S=f(X)\), \(F(v)=\sum_{x\in X}e(vf(x))\), \(T=T_8=\int |F|^8\),
where \(e(t)=\exp(2\pi i t)\). Write \(L=n^{o(1)}\) for a changing
subpower loss. Suppose \(T\ge n^{5+\delta}\) for fixed \(0<\delta\le1\).

A shore is an ordered quartet \(P=(x_1,x_2,x_3,x_4)\). Its row at
\(p\asymp n\) is its exact four-root score and its first binary score
\(f(x_1)+f(x_2)\bmod p\). Matched records \((P,Q)\) have the **same
row**. Denoting row sizes by \(m_r\),
\[
                       W=\sum_r m_r^2\ge T/p .
\]
The lower bound is Cauchy inside each exact score. For almost all primes
in the dyad, \(W\le LT/p\): a nonzero true first-block discrepancy
has divisor-many such primes, and the zero discrepancy costs
\(T_4^2\le Ln^4\) per prime. The fourth bound
\(T_4\le L n^2\) follows by choosing \(x-y\) as a divisor of each
nonzero binary score difference and then solving a quadratic.
Zero differences have \(O(n)\) representations.
Subsets of actual records can be encoded by zero weights; savings below
are relative to \(W\), not automatically to a much smaller subset.

Take \(I=\{1\}\) or \(I=\{1,2\}\), and put
\[
  R_I(Q)=\sum_{i\in I}y_i,\qquad
  d_{P,Q}(h)=\sum_{i\in I}(f(x_i+h)-f(y_i+h)).
\]
For measurable \(|w(P,Q;v)|\le1\), independent of the translation
index to be averaged, set
\[
 \mathcal A(v,h)=\frac1W\sum_P
         \left|\sum_{Q\text{ in the row of }P}
                  w(P,Q;v)\,e\big(vd_{P,Q}(h)\big)\right| .               \tag{1}
\]
The weights may depend on \(p\), both complete shores, the actual \(v\),
and an already selected real displacement \(d\). The outside absolute
values also allow a source-only unit multiplier chosen after the shift.
Using \(d_{P,Q}(h)-d_{P,Q}(0)\) instead makes no change to the theorem.

Use the actual joint-angle probability
\[
   d\mu(v)=\frac{|F(v)|^4|F(v+d)|^4}{H(d)}\,dv,\qquad
   H(d)=\int |F(v)|^4|F(v+d)|^4\,dv,\qquad H(d)\ge T/L.                  \tag{2}
\]
This includes \(d=0\). There is no need for \(H(d)/T\to1\).
For any integers \(h_0,D\), \(D\ne0\), and \(1\le J\le n^{O(1)}\), define
\[
  B=\sum_{\substack{0<|z|\le C_f M D^2J^2\\D^2\mid z}}
                   |\widehat\mu(z)|,\qquad C_f=24|a| .
\]
The following holds for almost every \(p\asymp n\), simultaneously
as an inequality for all these choices:
\[
 \boxed{\quad
 \int\mathbb E_{1\le j\le J}\mathcal A(v,h_0+Dj)^2\,d\mu(v)
     \ \le\ L\left(\frac{n^4}{W}+\frac1{\sqrt J}
                   +\frac1J\sqrt{\frac{n^4 B}{W}}\right).\quad}          \tag{3}
\]
Since \(B\le n^8/H(d)\), any \(J\ge n^{3/2-\delta+\epsilon}\)
gives a power saving in this bound. In particular one may take
**ordinary consecutive translations** with \(D=1,\ h_0=0\).
At critical height these are \(o(M)\) for small enough \(\epsilon\).
On the same angle law, up to a power-small mass both old peaks are at
least \(n^{(3+\delta)/4-\epsilon}\), since either low event costs at
most \(n^{3+\delta-4\epsilon}T_4/H(d)\).
Equation (3) is a mean-square estimate, not a uniform assertion for
every particular \(v\) or every particular \(j\).

**Critical low-fold strengthening.** If \(M=n^{2+o(1)}\) and
\(|kS|\le n^{2+o(1)}\) for every fixed \(k\), then \(T=n^{6+o(1)}\)
by Cauchy on \(4S\) and the fourth bound. Now
\[
                       B\le L\max(n,J^2/M)                              \tag{4}
\]
for every step \(D\) of polynomial size, since the Fourier support in
(2) lies in \(4S-4S\) and the [all-grid kernel theorem](original-critical-all-grids-and-raw-square-lifting.md)
applies at stride \(D^2\) and \(K=\max(1,J^2/M)\).
Thus **every** \(J\ge n^\epsilon\) already gives a power saving.
The same holds for the version \(T\ge n^{6-o(1)}\) in this model,
using the actual \(W\) in (3). Both old moduli in (2) are
\(n^{1-o(1)}\) for almost all its mass. For example \(D=p\)
makes every tested translation preserve the original raw residues
modulo \(p\), and \(D=1\) allows arbitrarily short polynomial ranges.
Section 4 below treats even a **single** prescribed nonzero shift in
a more restricted weight class.

## 2. A quadratic read without a residue-lift cap

We give the complete short counting argument, using the source-wise
Cauchy mechanism of the
[one-block anti-menu](https://github.com/Su-long-ai/math/blob/bde994dbb825fb637eb7c2f43c939a87560455c8/notes/support-astra63-native-prime-raw-residue-antimenu.md#9-source-wise-absolute-cancellation-even-with-an-adaptive-source-phase).
Write \(b_u=|\{x\in X:x\equiv u\bmod p\}|\) and \(B_p=\sum b_u^2\).
For almost every prime in the dyad \(B_p\le Ln\), by summing the
divisors of all nonzero raw differences. Exclude also primes dividing
\(6a\).

Let \(N(s)\) count ordered matched \(Q,Q'\) with
\(R_I(Q)-R_I(Q')=s\) over the integers. Then \(\sum N=W\).
For every \(s_0\bmod p\) we have
\[
                     \sum_{s\equiv s_0\bmod p} N(s)\le L n^4 .           \tag{5}
\]
By Cauchy on the reading histograms within each row it suffices to
prove this at zero. For \(I=\{1\}\), the first root pair has equal
residues, hence at most \(B_p\) actual choices. The second pair must
have equal scores modulo \(p\), with at most \(3B_p\) choices: a fixed
score-difference congruence has degree at most three in each direction,
and \(2b_u b_v\le b_u^2+b_v^2\). For \(I=\{1,2\}\), consider the same
raw pair sum \(s_*\) modulo \(p\) on the two shores. On this line
the binary score equals
\[
          a s_*^3+b s_*^2+c s_*+2e-(3a s_*+2b)y_1y_2.
\]
Thus outside \(3a s_*+2b=0\) the ordered residue pair is determined
up to permutation, with at most \(2B_p^2\) actual two-shore choices
in all. At the exceptional sum each shore separately has
\(\sum b_u b_{s_*-u}\le B_p\) actual pairs. In both arguments the
remaining two pairs have a prescribed **integer score difference**;
Cauchy on the true binary sums bounds this by \(T_4\le L n^2\).
This proves (5) with no central-residue deletion or individual
occupancy cap.

Cauchy in \(P\), using weights \(m_{\operatorname{row}(P)}\) and
their inverses, gives
\[
 W^2\mathcal A(v,h)^2\le
 W\sum_P\frac1{m_{\operatorname{row}(P)}}
      \left|\sum_{Q\text{ in its row}}w(P,Q;v)e(vd_{P,Q}(h))\right|^2 .
\]
Expand and average over \(j\). For fixed \(v\), the phase in each
\(Q,Q'\) term is a quadratic in \(j\), with leading coefficient
\(\pm3a vD^2s\). The cubic terms cancel exactly. Write
\[
               \Psi_J(\alpha)=\sup_\tau
        \left|J^{-1}\sum_{1\le j\le J}e(\alpha j^2+\tau j)\right|.
\]
The unrestricted linear coefficient absorbs all lower terms, including
the offset \(h_0\). As there are \(m_r\) choices of \(P\) for row \(r\),
the reciprocal row weight cancels. We obtain
\[
       \mathbb E_j\mathcal A(v,h_0+Dj)^2
                     \le W^{-1}\sum_s N(s)\Psi_J(3a vD^2s).              \tag{6}
\]

## 3. Averaging the physical angle without losing the small translated grid

Weyl differencing and the geometric-series bound give
\[
  \Psi_J(\alpha)^2\le J^{-1}+
       \frac2{J^2}\sum_{t=1}^{J-1}\min(J,\|2t\alpha\|^{-1}).
\]
At zero the minimum means \(J\). For \(K_r(u)=r^{-1}|\sum_{k<r} e(ku)|^2\)
with \(0\le k<r\), the minimum \(\min(J,\|u\|^{-1})\) is bounded by
an absolute constant times \(\sum_{r=1,2,4,\ldots,\ r\le J}K_r(u)\).
Indeed use a dyadic \(r\) comparable to the minimum with
\(r\|u\|\le1/2\), or \(r=1\) for bounded minima. Each Fejér coefficient
lies in \([0,1]\) and vanishes at \(|k|\ge r\).

First remove \(s=0\) in (6), paying at most \(L n^4/W\).
Average the last Weyl bound over \(s\ne0\) with weights \(N(s)/W\)
and over the actual law \(\mu\). The constant Fejér modes contribute
\(O(\log(2J)/J)\). For \(t>0,\ k\ne0\), the nonconstant mode samples
\(\widehat\mu(\pm6aD^2stk)\). Every nonzero frequency is counted at
most \(L\) times: the signed factors \(s,t,k\) are divisors of a
nonzero integer of polynomial height, and there are \(O(\log(2J))\)
possible Fejér scales. The frequency is in the exact grid defining
\(B\), since \(|s|\le4M\). Using (5) gives
\[
       W^{-1}\sum_{s\ne0}N(s)\int\Psi_J(3a vD^2s)^2\,d\mu(v)
             \le L\left(\frac1J+\frac{n^4B}{WJ^2}\right).
\]
Cauchy and (6) prove (3). Finally, expanding the eight factors in
(2) and ignoring their unit coefficients gives
\(\sum_z|\widehat\mu(z)|\le n^8/H(d)\), as used above.
This proof neither requires a rational high angle nor changes the
displacement \(d\) in (2).

### A fixed rational high angle

There is a companion not averaged in \(v\). Suppose \(v=b_*/p^3+\xi\)
with \(p\nmid b_*\), set \(D=p\), and let \(1\le J<p\). In (6) the
quadratic phase differs from its rational part by at most
\(O_f(|\xi|p^2 M J^2)\) in each summand. For the rational part, the
same Weyl inequality averaged over the \(p\) residues of \(s\) gives
\(O(\log p/J)\) for \(\Psi_J^2\), since every \(6ab_*t\) is a unit.
Using the full residue bound (5), not just its integer consequence,
and then Cauchy, gives
\[
       \mathbb E_j\mathcal A(v,h_0+pj)^2
          \ll L\sqrt{\frac{p n^4}{WJ}}+O_f(|\xi|p^2 M J^2).              \tag{7}
\]
Thus \(J=n^{1-\delta+\epsilon}\) works at \(\xi=0\) with
\(0<\epsilon<\delta\). In the critical low-fold model one may take
\(J=n^\epsilon\) for any fixed \(0<\epsilon<1\), **after selecting**
the genuine \(p^3\) high angles in
[the exact mixed comb argument, §5](original-exact-mixed-combs-and-true-high-digit-supply.md#5-at-a-genuine-high-anchor-the-auxiliary-grid-can-be-removed).
The weights can depend on the selected high angle. No fresh phase
parameter unrelated to the literal translation \(pj\) is necessary.

## 4. A single prescribed nonzero integer shift

Here retain the critical low-fold hypotheses of (4). We allow weights
of the form
\[
        w(P,Q;v)=\sum_\xi c_{P,Q,\xi}e(v\xi),\qquad
        \sum_\xi |c_{P,Q,\xi}|\le1,\qquad
        \xi\in kS-kS
\]
for any fixed \(k\). This includes arbitrary \(v\)-independent
coefficients of modulus at most one, as well as bounded mixtures of
actual balanced score phases. The weights may now depend on the
chosen shift \(h\). For **one target slot** \(I=\{1\}\) and **every**
integer \(0<|h|\le C M\),
\[
                           \int\mathcal A(v,h)^2\,d\mu(v)
                                       \le n^{-1+o(1)}.                  \tag{8}
\]
Indeed in the expanded row Cauchy inequality, a nonzero integral
requires
\[
    g_h(y)-g_h(y')\in (5+2k)S-(5+2k)S,\qquad
                  g_h(y)=f(y+h)-f(y),
\]
where \(y,y'\) are the two target first roots. This follows by
removing the old difference \(f(y)-f(y')\), the two weight
frequencies and the support of (2). Moreover
\[
             g_h(y)-g_h(y')=h(y-y')\{3a(y+y'+h)+2b\}
\]
has size \(O_{f,C}(M^2 |h|)\). The all-grid theorem gives at most
\(L n\) possible values. Each nonzero value has \(L\) representations
by divisors; zero has \(O(n)\) by the two linear factors. Hence
only \(L n\) actual pairs \(y,y'\) remain. For each, the remaining
first-block roots have at most \(3B_p\) choices as in §2 and the
last two pairs have at most \(T_4\). This gives \(L n^4\) relevant
\(Q,Q'\), and finishes (8) since \(W\ge n^{5-o(1)}\).
This support argument is the same quadratic fact underlying the
[independent mixed shifted-sum test](https://github.com/Su-long-ai/math/blob/455bae2823ccfc08ea3a205fa0d54f2ce6c02979/notes/support-astra63-native-shift-separates-original-score-stock.md); here it is used **inside the
original marked rows** and after the source-wise absolute value.

For the **whole first block** \(I=\{1,2\}\), (8) holds for almost every
prime for each **prescribed** \(h\ne0,\ |h|\le C M\), selected before
the prime. The same argument leaves \(L n\) possible values of
\(g_h(y_1)+g_h(y_2)-g_h(y'_1)-g_h(y'_2)\). For each value, choosing
\(y_1,y_2\) leaves only \(L\) possibilities for \(y'_1,y'_2\):
complete the square in the two identical nondegenerate integral
quadratics \(g_h\) to count representations as a sum of two squares;
the integer has polynomial height, with zero allowing just one pair.
Including the two complementary pairs costs at most \(T_4\).
Thus at most \(L n^5\) ordered pairs of true quartets are eligible
**before** the prime match. When the first original binary discrepancy
is nonzero, divisor averaging over \(p\asymp n\) reduces this to
\(L n^4\) typically. Zero discrepancy already costs at most \(T_4^2\).
The large inventory of all primes was not used for the one-slot result.

## 5. No hidden supply of translated roots

There is also a direct positive counting consequence of the same
single-slot factorization, following the
[shifted six-count](https://github.com/Su-long-ai/math/blob/455bae2823ccfc08ea3a205fa0d54f2ce6c02979/notes/support-astra63-native-shift-separates-original-score-stock.md).
In the critical low-fold model put \(S_h=f(X+h)\) and let \(F_h\)
be its sum with genuine root multiplicities. For every
\(0<|h|\le CM\) and every \(\alpha\in\mathbb T\),
\[
          \int |F(v)|^4 |F_h(v+\alpha)|^2\,dv\le L n^3,\qquad
                             |2S+S_h|\ge n^{3-o(1)}.                     \tag{9}
\]
Indeed in the six-root equality, \(g_h(y)-g_h(y')\in3S-3S\);
the same kernel and divisor argument leaves at most \(L n\)
actual pairs. The complementary four roots cost at most \(T_4\),
and ignoring coefficients of modulus one is valid. Cauchy on the
\(n^3\) actual triples at \(\alpha=0\) proves the second assertion.
Any one translate of any fixed signed fold of \(S\) therefore contains
at most \(n^{1/2+o(1)}\) of the actual translated scores, counted by
roots: if there were \(m\), adding \(2S\) gives \(n^2m\) ordered
triples in a set of size at most \(L n^2\), so \(n^2 m^2/L\le L n^3\).
In particular \(\int |F_h(v+\alpha)|^2\,d\mu(v)\le L n\) by bounding
one of the old fourth powers by \(n^4\) in (2). The old joint
peaks do not persist under even one such genuine input translation.
A simple shift of all the raw roots is not a way to realize
the central weight at the translated test.

**Boundary.** None of the estimates supplies a positive lower bound
for (1) at a nonzero translation. The original eight roots stay fixed;
evaluating a polynomial at a shifted input is not a certificate that
the input is another root of \(X\). In particular (8) precludes
transferring the large original angular signal to all such readings
at the same cost. It is not a bound of size \(n^5\) for the unrestricted
eighth moment.

[Finite regression](../experiments/original_real_translation_weyl.py)
checks the physical row energy, the residue cap, the exact quadratic
Weyl coefficient, all-grid shifted support and the Fejér majorant.
