# Adversarial verifier — cross-prime evaluation determinants exactify a common modular curve without coefficient coherence

**Status:** proved characteristic-zero exactification theorem for a common physical point set. This is the strongest clean replacement for the false one-prime modular-to-exact shortcut.

The current B09/A02 critical branch can force a rich bounded-degree modular curve on one physical port. The preceding verifier note shows that one prime is insufficient: the curve coefficients may have height comparable to the prime and may vary with the prime.

There is, however, a coefficient-free cross-prime route.

The modular curves themselves may vary arbitrarily. What must remain fixed is the **same set of actual integer chord points**.

---

## 1. Evaluation matrix

Fix a degree
\[
D\ge1.
\]

Let
\[
\mathcal M_D
=
\{X^iY^j:i,j\ge0, i+j\le D\}.
\]
Its size is
\[
\boxed{
N_D=\binom{D+2}{2}.
}
\tag{1}
\]

Let
\[
S=\{(x_s,y_s):s\in\mathcal S\}
\subset[-M,M]^2\cap\mathbf Z^2
\]
be one fixed physical point set.

Form the integer evaluation matrix
\[
E_D(S)
=
\bigl(m(x_s,y_s)\bigr)_
{s\in\mathcal S, m\in\mathcal M_D}.
\tag{2}
\]

A nonzero polynomial
\[
g(X,Y)=\sum_{m\in\mathcal M_D}c_m m(X,Y)
\]
of degree at most \(D\) vanishes on \(S\) over a field exactly when the column vector \((c_m)\) lies in the kernel of the evaluation matrix over that field.

---

## 2. One modular curve means every maximal minor vanishes

Let \(p\) be a prime.

Assume there exists a nonzero polynomial
\[
g_p\in\mathbf F_p[X,Y],
\qquad
\deg g_p\le D,
\]
such that
\[
g_p(x_s,y_s)=0\pmod p
\qquad
\text{for every }s\in\mathcal S.
\tag{3}
\]

Then
\[
\operatorname{rank}_{\mathbf F_p}E_D(S)<N_D.
\]
Therefore every
\[
N_D\times N_D
\]
minor \(\Delta\) of \(E_D(S)\) satisfies
\[
\boxed{p\mid\Delta.}
\tag{4}
\]

Crucially, (4) does not remember the coefficients of \(g_p\).

So if the same point set is contained in unrelated degree-\(D\) curves for many primes, every one of those primes divides the **same integer minors**.

---

## 3. Exact height of the minors

For a monomial
\[
m=X^iY^j,
\qquad
\deg m=i+j,
\]
every evaluation on \([-M,M]^2\) has size at most
\[
M^{\deg m}.
\]

In a determinant term, each monomial column appears exactly once. Hence the total power of \(M\) is the sum of the degrees of all monomials in \(\mathcal M_D\):
\[
\Sigma_D
=
\sum_{d=0}^D d(d+1).
\]
The closed form is
\[
\boxed{
\Sigma_D
=
\frac{D(D+1)(D+2)}3.
}
\tag{5}
\]

Therefore every maximal minor obeys
\[
\boxed{
|\Delta|
\le
N_D!\,M^{\Sigma_D}.
}
\tag{6}
\]

Hadamard gives a comparable constant; the exponent \(\Sigma_D\) is the important quantity.

Examples:
\[
D=1:
\quad N_1=3,\quad\Sigma_1=2;
\]
\[
D=2:
\quad N_2=6,\quad\Sigma_2=8;
\]
\[
D=3:
\quad N_3=10,\quad\Sigma_3=20.
\]

---

## 4. Cross-prime exactification theorem

Let
\[
\mathcal P
\]
be a set of pairwise distinct primes such that for every
\[
p\in\mathcal P
\]
the same physical point set \(S\) is contained in some modular curve
\[
g_p=0,
\qquad
\deg g_p\le D.
\]

Put
\[
R=\prod_{p\in\mathcal P}p.
\]

By (4),
\[
R\mid\Delta
\]
for every maximal minor.

If
\[
\boxed{
R>N_D!\,M^{\Sigma_D},
}
\tag{7}
\]
then (6) forces
\[
\Delta=0
\]
for every maximal minor.

Hence
\[
\operatorname{rank}_{\mathbf Q}E_D(S)<N_D.
\]

Therefore there is a nonzero rational polynomial
\[
G\in\mathbf Q[X,Y],
\qquad
\deg G\le D,
\]
with
\[
\boxed{
G(x_s,y_s)=0
\quad
\text{for every }s\in\mathcal S.
}
\tag{8}
\]

Clearing denominators gives a primitive integer polynomial of the same degree.

So:

> **Cross-prime common-set exactification.**  
> Prime-dependent modular curves of bounded degree automatically collapse to one characteristic-zero bounded-degree curve once the same actual integer point set survives enough primes for their product to exceed the evaluation-minor height.

No modular factor coefficient is ever lifted.

---

## 5. Affine-line case: the threshold is only quadratic height

For \(D=1\),
\[
N_1=3,
\qquad
\Sigma_1=2.
\]

The maximal minors are the ordinary affine-collinearity determinants
\[
\det
\begin{pmatrix}
1&x_1&y_1\\
1&x_2&y_2\\
1&x_3&y_3
\end{pmatrix}.
\tag{9}
\]

Thus if the same integer point set lies on **some affine line modulo each prime** in \(\mathcal P\), where the slope and intercept may change with the prime, and
\[
\prod_{p\in\mathcal P}p
>
6M^2,
\tag{10}
\]
then every triple is exactly collinear over \(\mathbf Q\). Consequently the whole set lies on one exact affine line.

For lines through the origin one can use the two-column matrix \((x,y)\) and the pair determinant
\[
x_1y_2-x_2y_1.
\]
Then the sharp elementary height is
\[
|x_1y_2-x_2y_1|\le2M^2,
\]
so
\[
\boxed{
\prod p>2M^2
}
\tag{11}
\]
already forces exact rational collinearity.

This directly repairs the slope-height obstruction from the sawtooth countermodel if a second/third independent prime acts on the **same chords**.

---

## 6. Why this theorem does not yet close the current modular branch

The current incidence theorem is one-prime and popularity-based.

At a prime \(p\), it can produce a rich subset
\[
S_p\subset R
\]
lying on one degree-\(D\) curve, with
\[
|S_p|\ge K^{1-\varepsilon}.
\]

At another prime \(q\), the rich subset
\[
S_q
\]
may be different.

The determinant theorem needs one common set
\[
S_*\subseteq\bigcap_{p\in\mathcal P}S_p
\]
large enough to matter.

Thus the exact remaining quantifier is:
\[
\boxed{
\text{primewise rich modular curves}
\quad\Longrightarrow?\quad
\text{one power-large common physical chord subset across many primes}.
}
\tag{12}
\]

Without such synchronization, a bank of primes can distribute its rich subsets almost disjointly and no fixed determinant accumulates the full prime product.

This is the curve analogue of the prime-selection entropy already exposed by the five-root verifier.

---

## 7. Weighted/common-subset variants

The same proof is compatible with weights.

If each prime supplies a modular curve carrying a large amount of the original chord weight, one needs a weighted dependent-random-choice / entropy argument that extracts a common physical subset or a common collection of \(N_D\)-tuples across many primes.

It is enough to force a power-large family of the same
\[
N_D
\]
physical chords to recur across a prime product satisfying (7), because the corresponding evaluation determinant is then zero exactly.

For the two-sided B09/A02 branch one may apply the theorem separately to the left and right chord sets, or to a product embedding if the same prime family synchronizes both ports.

---

## 8. Sharpness of the product-height gate

The product threshold cannot be removed.

For \(D=1\), take three integer points with nonzero collinearity determinant
\[
\Delta\ne0.
\]
They are collinear modulo every prime dividing \(\Delta\), although they are not collinear over \(\mathbf Q\).

For example
\[
(0,0),\quad(1,0),\quad(0,30)
\]
have
\[
|\Delta|=30.
\]
They are collinear modulo
\[
2,3,5
\]
because the third point reduces to the horizontal line modulo each prime, but they are not exactly collinear.

The product
\[
2\cdot3\cdot5=30
\]
only matches the determinant height; it does not exceed it.

This is the exact finite obstruction behind (7).

---

## 9. Verifier consequence for the current proof tree

The modular-carrier branch should now be split into two tasks.

### M1 — common-point-set synchronization

Show that a power-dense set of the **same actual target chords** lies on bounded-degree modular components for enough original/attached primes.

No coefficient matching is needed.

### M2 — determinant exactification

Once M1 supplies a common set and
\[
\prod p>N_D!M^{\Sigma_D},
\]
exactification is automatic by the theorem above.

This is strictly cleaner than lifting each modular curve coefficient-by-coefficient.

For degree one the required prime product is only quadratic in the chord height; for higher fixed degree the exponent is explicit in (5).

---

## 10. Verdict

**PROVED**

\[
\boxed{
\text{same integer point set}
+
\text{degree-}D\text{ modular containment at many primes}
+
\prod p>N_D!M^{\Sigma_D}
\Longrightarrow
\text{one exact degree-}D\text{ carrier}.
}
\]

**NOT PROVED**

- a common rich physical chord subset across the prime bank;
- enough prime product on that common subset;
- a direct weighted version avoiding explicit subset extraction.

The next adversarial target is therefore the synchronization/entropy step, not modular coefficient lifting.
