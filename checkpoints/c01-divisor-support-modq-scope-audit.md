# C01 checkpoint — integer divisor disjointness does not directly eliminate one-prime derivative congruences

**Status: PROVED scope correction for the four-/eight-divisor derivative route. The divisor normal forms are valid and useful, but their outside-mask prime-support disjointness cannot by itself contradict the current heavy \((\zeta,\nu)\)-derivative equations, because those equations live only in the selected field \(G_q\). Scalar eighth remains OPEN at a genuine modular incidence / exact-lifting step.**

C02's four-divisor normal form and C01's aligned eight-divisor refinement are
exact characteristic-zero arithmetic statements.

For example, outside one polynomial-height integer mask
\(\mathfrak M\), the divisor codes

\[
D_1,\ldots,D_8
\]

have pairwise disjoint prime support.

The current heavy derivative condition, however, is

\[
\partial_UF_e(R)=b
\in
G_q
=
\mathbf F_q\times\mathbf F_q^\times.
\]

After denominators are cleared, its additive and multiplicative equations
are congruences

\[
A(D_1,\ldots,D_8,\Delta_1,\ldots)\equiv0\pmod q,
\]

\[
B(D_1,\ldots,D_8,\Delta_1,\ldots)\equiv0\pmod q.
\]

They are not literal integer equalities.

Moreover the synchronized book satisfies

\[
q\mid h.
\]

Hence the active prime \(q\) already belongs to the natural divisor mask
through every upper/lower same-record difference \(h\).

Therefore a factorization of the mod-\(q\) derivative numerator does **not**
justify the implication

\[
\text{factor vanishes}
\Longrightarrow
\text{two divisor codes share a prime outside }\mathfrak M.
\]

That inference is valid only after one of the following stronger steps:

1. the factor is shown to vanish as an exact characteristic-zero identity on
   a power-rich lifted carrier;

2. the same fixed integer factor vanishes modulo sufficiently many
   independent primes whose product exceeds its height;

3. a separate exact divisibility relation, rather than a field congruence,
   is derived from the derivative equations.

Without such a bridge, outside-mask prime disjointness is a structural input
for exact-carrier classification, not a direct one-prime contradiction.

---

## 1. Location of the derivative equations

The collapsed heavy fibre is

\[
\#\left\{
R\in\mathcal B:
R+U\in\mathcal B,\ 
F_e(R+U)F_e(R)^{-1}=b
\right\}
=
K^{1-o(1)}.
\]

Here

\[
F_e=(\zeta_e,\nu_e)
\]

is the physical q-native one-port label.

Thus

\[
\zeta_e(R+U)-\zeta_e(R)=b_{\rm add}
\quad\text{in }\mathbf F_q,
\tag{1}
\]

\[
\nu_e(R+U)/\nu_e(R)=b_{\rm mult}
\quad\text{in }\mathbf F_q^\times.
\tag{2}
\]

If one chooses integer representatives and clears denominators, (1)--(2)
say only

\[
q\mid A_{\rm int},
\qquad
q\mid B_{\rm int}.
\tag{3}
\]

The integer numerators \(A_{\rm int},B_{\rm int}\) may have polynomial
height far larger than \(q\).  Equation (3) does not make them zero.

---

## 2. The active q-prime is inside the divisor mask

For one exact-h record the upper and lower divisor codes satisfy

\[
\gcd(\sigma,\tau)\mid A_0 h
\]

with \(A_0=27a^2\).

The q-native book has

\[
q\mid h.
\]

So q is among the primes which the mask explicitly allows to occur in more
than one divisor code.

In the eight-divisor parallelogram the same issue persists: every
upper/lower pair with the same horizontal translation differs by \(h\), so
the complete mask contains powers/factors divisible by \(q\).

Therefore even a factorization of a derivative congruence into a product

\[
D_iD_j\cdot C\equiv0\pmod q
\]

would only force q-divisibility of one factor.  That is not an
outside-mask violation.

---

## 3. Minimal sharpness examples

The obstruction is elementary and cannot be removed by pairwise
coprimality.

Take pairwise coprime integers \(u,v\) with

\[
q\nmid uv.
\]

They can satisfy

\[
u+v\equiv0\pmod q
\]

without sharing any prime factor at all.

Likewise, for any prescribed nonzero residues
\[
\bar u,\bar v\in\mathbf F_q^\times
\]
satisfying one bounded-degree algebraic relation, CRT permits integer lifts
whose prime supports outside a fixed finite mask are disjoint.

So a mod-q polynomial relation among divisor codes is logically independent
of their characteristic-zero gcd structure.

This remains true even if every individual code divides one of the exact
score integers \(\Lambda(S+r)\): divisibility by those different
polynomial-height integers does not turn a q-congruence into an exact
equality.

---

## 4. What the divisor normal form still buys

The correction does **not** make the divisor coordinates useless.

They provide three strong inputs.

### A. Exact lift multiplicity

For fixed score and divisor code, the binary root pair is reconstructed up
to bounded signs.

### B. Exact-carrier rigidity

If a positive-dimensional modular relation can be lifted to one bounded
characteristic-zero relation, the eight outside-mask prime supports are
pairwise disjoint and may strongly restrict/factor that lifted carrier.

### C. Modular incidence coordinates

The divisor variables turn the heavy derivative fibre into an explicit
bounded-degree incidence problem over \(\mathbf F_q\), with exact integer
provenance attached to every point.

A correct next proof can exploit the number of residues/lifts per divisor
class without pretending the congruence is an integer identity.

---

## 5. Legal routes from one-prime congruence to exact arithmetic

The next bridge must be one of the following.

### Route I: rich modular component plus two-prime lifting

Show that a near-linear number of physical points in one fixed bounded-degree
mod-q derivative component forces the same component to recur at another
independent retained prime, or determines a bounded characteristic-zero
component through CRT.

Only after that lift may outside-mask gcd disjointness be used as an exact
factorization obstruction.

### Route II: direct modular incidence saving

Work entirely over \(\mathbf F_q\).

Use the bounded-degree derivative equations together with the q-column
injectivity, fixed p-row provenance, and exact-score lift multiplicities to
prove a fixed-power upper for physical points on every modular component
that does not exact-lift.

This is an incidence/counting theorem, not an integer gcd contradiction.

### Route III: derive an actual divisibility

Manipulate the cubic formulas until the fixed derivative relation implies
an exact statement such as

\[
D_i\mid C\,D_j
\]

or a fixed nonzero integer resultant divides a combination of divisor codes.

Then the outside-mask prime supports become directly relevant.

No such exact divisibility follows merely from (1)--(2).

---

## 6. Consequence for the proposed numerator-factor search

The following proposed shortcut is invalid:

> factor the cleared derivative numerator over the divisor chart; if a factor
> contains two divisor variables, declare that it forces a forbidden common
> prime.

A factor which vanishes **modulo q** is only a field equation.

It may define a perfectly legitimate large modular hypersurface whose
integer representatives remain pairwise coprime outside the mask.

The factor search is still useful for identifying

- exact symmetry factors;
- components defined over \(\mathbf Z\);
- low-degree modular components for incidence estimates.

But every claimed gcd contradiction must state the missing
modular-to-exact step explicitly.

---

## 7. Updated P0

After this audit, the aligned eight-divisor object should be viewed as

\[
\boxed{
\text{exact integer provenance}
+
\text{bounded-degree mod-q derivative incidence}.
}
\]

The strongest current target is therefore:

> prove that a fixed \((e,U,b)\) derivative incidence component cannot contain
> \(K^{1-o(1)}\) synchronized physical lifts unless it comes from one
> bounded-degree characteristic-zero carrier; then use the existing exact
> carrier / divisor-support ledger.

For the two-center aligned version, require the same statement
simultaneously on the two horizontal edges of the score parallelogram.

No global STATUS.md / HANDOFF.md edit is made.
