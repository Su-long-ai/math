# C01/C08 interface — nonzero broad-score planes admit critical constant-doubling physical three-code carriers

**Status: PROVED support-level counterexample / route correction. This is NOT a scalar-eighth counterexample.**

The previous checkpoint reduced a critical low-doubling broad score plane to
a one-dimensional low-doubling physical potential set at fixed
\[
C_0\ne0.
\]

A tempting successor was to prove that such a potential set cannot exist on
the irreducible cubic pair-sum cover.

That statement is false, already for the pure cubic.

For every sufficiently large prime
\[
p\equiv11\pmod{12},
\]
take
\[
P(X)=X^3
\]
over \(\mathbf F_p\).

There is a physical root set
\[
\mathcal A\subset\{0,\ldots,p-1\}
\]
of cardinality
\[
n\asymp\sqrt p
\]
and a set \(\mathcal X\) of genuine four-distinct first-prime conditional
records such that:

1. every record has the same **nonzero** three-code score
   \[
   C=1;
   \]
2. every original row is nonzero modulo \(p\);
3. \(P\) is injective modulo \(p\) on the selected root set;
4. the genuine three-code support contains
   \[
   \boxed{
   \mathcal X_{\rm code}
   =
   \{(1,a,b):a,b\in Y,\ a\ne b\}
   }
   \tag{1}
   \]
   for a set \(Y\subset\mathbf F_p\) with
   \[
   |Y|\asymp\sqrt p\asymp n;
   \]
5. \(Y\) lies in one cyclic interval of length \(O(\sqrt p)\), hence
   \[
   |Y-Y|=O(|Y|);
   \]
6. consequently
   \[
   \boxed{
   |\mathcal X_{\rm code}-\mathcal X_{\rm code}|
   =O(|\mathcal X_{\rm code}|)
   }
   \tag{2}
   \]
   while
   \[
   \boxed{
   |\mathcal X_{\rm code}|=\Theta(p)=\Theta(n^2).
   }
   \tag{3}
   \]

Thus a **critical-size constant-doubling physical carrier on a nonzero broad
score plane really exists**.

This refutes any support-only plan that tries to eliminate the broad-score
BSG branch using:

- \(S_3\) monodromy alone;
- absence of low-doubling potential sets;
- rank-two affine/Freiman geometry alone.

The remaining proof must use information absent from the bare modular
three-code support, such as the genuine reciprocal row weights, exact
integer lifts/carries, or a signed operator coordinate.

---

## 1. The score-one physical pair involution

Since
\[
p\equiv2\pmod3,
\]
the cube map
\[
x\mapsto x^3
\]
is a permutation of \(\mathbf F_p\).

For every
\[
x\in\mathbf F_p
\]
there is therefore a unique
\[
w=F(x)
\]
satisfying
\[
\boxed{x^3+w^3=1.}
\tag{4}
\]

By symmetry,
\[
F(F(x))=x.
\]
So the score-one ordered pairs form the graph of an involution.

For the pure cubic the A01 pair potential is
\[
\Phi(x,w)=3(x^2+w^2).
\tag{5}
\]

Let
\[
\mathcal Y
=
\{\Phi(x,F(x)):x\in\mathbf F_p\}.
\]

---

## 2. Every potential has at most six score-one pair lifts

Put
\[
s=x+w,\qquad q=xw.
\]

Equation (4) gives
\[
1=x^3+w^3=s^3-3qs.
\]
Since \(s=0\) would make the left side zero, \(s\ne0\), and
\[
q=\frac{s^3-1}{3s}.
\tag{6}
\]

The potential is
\[
\Phi=3(s^2-2q).
\]
Substituting (6),
\[
\boxed{
\Phi=s^2+\frac2s.
}
\tag{7}
\]

Therefore a prescribed potential \(y\) forces
\[
\boxed{
s^3-ys+2=0,
}
\tag{8}
\]
so there are at most three possible pair sums \(s\).

For each \(s\), equation (6) fixes \(q\), and the ordered pair \((x,w)\)
is obtained from
\[
Z^2-sZ+q=0,
\]
giving at most two ordered roots.

Hence
\[
\boxed{
\#\{(x,w):x^3+w^3=1,\ \Phi(x,w)=y\}\le6.
}
\tag{9}
\]

There are exactly \(p\) ordered score-one pairs by the cube bijection.
Thus
\[
\boxed{
|\mathcal Y|\ge p/6.
}
\tag{10}
\]

---

## 3. A short interval captures \(\asymp\sqrt p\) potential values

Let
\[
m=\lfloor\sqrt p\rfloor
\]
and, for \(t\in\mathbf F_p\), let
\[
I_t=t+\{0,1,\ldots,m-1\}.
\]

Averaging over all translates,
\[
\frac1p\sum_t|\mathcal Y\cap I_t|
=
\frac{m|\mathcal Y|}{p}
\ge
\frac m6.
\tag{11}
\]

Therefore some translate \(I\) satisfies
\[
|\mathcal Y\cap I|\ge m/6.
\tag{12}
\]

There is at most one diagonal score-one pair \(x=w\), since
\[
2x^3=1
\]
has a unique solution.

Delete its potential if present and put
\[
Y=(\mathcal Y\cap I)\setminus\{\text{diagonal potential}\}.
\]
For large \(p\),
\[
\boxed{|Y|\ge m/7.}
\tag{13}
\]

Because \(Y\subset I\) and \(m<p/2\),
\[
\boxed{|Y-Y|\le2m-1=O(|Y|).}
\tag{14}
\]

Thus the potential set already has absolute-constant additive doubling.

---

## 4. Distinct selected potentials give endpoint-disjoint physical pairs

For every
\[
y\in Y
\]
choose one ordered score-one pair
\[
U_y=(x_y,w_y)
\]
with
\[
\Phi(U_y)=y.
\]

If two selected pairs for distinct potentials shared a physical root \(r\),
then the score-one relation (4) would force the other endpoint to be the
unique partner \(F(r)\).

Hence the two unordered pairs would coincide, and so would their potential,
contradicting distinctness of the chosen \(y\)'s.

Therefore
\[
\boxed{
\{x_y,w_y\}_{y\in Y}
\text{ are pairwise disjoint two-element sets}.
}
\tag{15}
\]

Put
\[
\mathcal A_0
=
\bigcup_{y\in Y}\{x_y,w_y\}.
\]
Then
\[
\boxed{
|\mathcal A_0|=2|Y|\asymp\sqrt p.
}
\tag{16}
\]

The cube map is injective on all of \(\mathbf F_p\), so in particular
\[
P|_{\mathcal A_0}
\]
is injective modulo \(p\).

If a literal height witness is desired, append the unused root \(p-1\) when
necessary.  This changes the root count by at most one and gives
\[
M\asymp p\asymp n^2.
\]

---

## 5. Cartesian score-one records

Take two distinct potentials
\[
a,b\in Y
\]
and write
\[
U_a=(x_a,w_a),
\qquad
U_b=(x_b,w_b).
\]

Form the four-root record in A01 ordering
\[
\boxed{
q_{a,b}
=
(x_a,\ x_b,\ w_b,\ w_a).
}
\tag{17}
\]

By (15), its four roots are distinct.

Its two original chord scores are
\[
P(x_a)-P(x_b)
=
x_a^3-x_b^3
\tag{18}
\]
and
\[
P(w_b)-P(w_a)
=
w_b^3-w_a^3
=
(1-x_b^3)-(1-x_a^3)
=
x_a^3-x_b^3.
\tag{19}
\]

Thus \(q_{a,b}\) is a genuine first-prime same-row conditional record.

The row is nonzero because
\[
x_a\ne x_b
\]
and the cube map is injective.

Its A01 three-code is exactly
\[
C
=
P(x_a)+P(w_a)
=
1,
\tag{20}
\]
\[
A
=
\Phi(x_a,w_a)
=
a,
\tag{21}
\]
\[
B
=
\Phi(x_b,w_b)
=
b.
\tag{22}
\]

Therefore the physical code support contains exactly the off-diagonal
Cartesian family (1).

---

## 6. Critical size and constant doubling

Let
\[
r=|Y|.
\]

The constructed code family has
\[
\boxed{
|\mathcal X_{\rm code}|
=
r(r-1)
=
\Theta(p)
=
\Theta(n^2).
}
\tag{23}
\]

All code differences lie in
\[
\{0\}\times(Y-Y)\times(Y-Y).
\]
Hence by (14),
\[
|\mathcal X_{\rm code}-\mathcal X_{\rm code}|
\le
(2m-1)^2.
\tag{24}
\]

Since \(r\ge m/7\),
\[
\frac{
|\mathcal X_{\rm code}-\mathcal X_{\rm code}|
}{
|\mathcal X_{\rm code}|
}
=O(1).
\tag{25}
\]

So the doubling is bounded by an absolute constant independent of \(p\).

---

## 7. Why this does not contradict the paid zero-score sector

The earlier sharp model at
\[
C=0
\]
is contained in C01's paid double-zero pair-score sector.

The present construction has
\[
\boxed{C=1\ne0.}
\]
It therefore survives that deletion.

It also survives:

- four-distinct-root cleanup;
- nonzero original-row cleanup;
- first-prime injective-root cleanup.

So the broad-score-plane low-doubling phenomenon is not a zero-score
artifact.

---

## 8. Exact limitation: this is not a weighted Young extremizer

The construction proves a statement about the **physical modular support**.

It does **not** prove that the genuine pushed A01 weights
\[
\frac1{n^2N_g}
\]
make this family saturate Young/BSG.

The row populations
\[
N_g
\]
must still be audited.  Likewise the records spread over many exact integer
carry/lift values.

Therefore this is not a scalar-eighth counterexample.

What it does prove is decisive for route selection:

\[
\boxed{
\text{support geometry + }S_3\text{ monodromy cannot eliminate the broad-score branch.}
}
\tag{26}
\]

Any valid successor must retain at least one of:

1. the reciprocal row weights \(1/N_g\);
2. exact integer carry/lift provenance;
3. a genuinely signed phase/voltage operator.

---

## 9. Finite regression

The companion regression file
experiments/c01_nonzero_broad_score_low_doubling_carrier.py
checks the construction for retained primes including
\[
p=1019,\ 2039,\ 5003,\ 10007.
\]

For example at
\[
p=5003:
\]
- \(|\mathcal Y|=1988\);
- \(m=70\);
- one length-70 interval contains \(42\) potential values;
- all 42 selected score-one pairs are mutually endpoint-disjoint;
- the root set has 84 selected endpoints;
- the off-diagonal Cartesian family has
  \[
  42\cdot41=1722
  \]
  physical records.

No global STATUS.md / HANDOFF.md edit is made.
