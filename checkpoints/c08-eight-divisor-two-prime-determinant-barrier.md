# C08 checkpoint — the synchronized eight-divisor P0 does not rescue the standard two-prime determinant method

**Status: PROVED exponent audit / route warning for the new two-center eight-divisor normal form. Scalar eighth remains OPEN at genuinely anisotropic/deep/divisor-sensitive lifting.**

The two-center synchronized heavy-derivative P0 now consists of four genuine
exact-level records

\[
R,\ R+U,\ R+V,\ R+U+V
\]

with upper exact scores

\[
S,\ S+U,\ S+V,\ S+U+V,
\]

one common exact nonzero vertical level \(h\), and two copies of the same
fixed \(G_q\)-valued one-port derivative equation.

The eight-divisor normal form is a major arithmetic simplification, but it
does **not** reduce the underlying characteristic-zero dimension.

Consequently the straightforward p/q ideal-filtration determinant method is
even farther from the Hadamard threshold than in the older one-center audit.

Work in the original four-record root variables, each of archimedean height

\[
B\asymp M.
\]

At critical height,

\[
p,q=B^{1/2+o(1)}.
\]

The exact four-record score-parallelogram variety has dimension

\[
\boxed{9.}
\]

On it:

- the two fixed \(G_q\)-derivative equations contribute at most four
  independent q-normal directions;
- the common fixed p-row pair contributes only one independent p-normal
  direction.

Even granting maximal independence and perfect multiplicativity of the
p-adic and q-adic determinant divisibilities, the standard ideal-order
budget is only

\[
\boxed{
\left(\frac14+o(1)\right)E N(E)
}
\]

in base-\(B\) exponent, whereas the archimedean determinant has exponent

\[
\boxed{
\left(\frac9{10}+o(1)\right)E N(E).
}
\]

Thus

\[
\boxed{
\frac{\text{naive two-prime divisor exponent}}
{\text{Hadamard exponent}}
=
\frac{5}{18}+o(1).
}
\]

So the eight-divisor reparameterization by itself does not make modular
lifting legal.

A successful determinant/lifting argument must visibly exploit something
not counted in this first-order codimension ledger:

1. the pairwise outside-mask prime-support disjointness of the eight divisor
   codes;
2. the transverse p-horizontal / q-vertical support grid;
3. a deeper p- or q-adic digit;
4. a genuinely smaller anisotropic box after divisor localization;
5. an exact divisibility/resultant which removes characteristic-zero
   dimension before the determinant is formed.

---

## 1. Exact dimension of the four-record parallelogram

One exact-\(h\) outer record has four root variables and one exact cubic
equation, hence dimension three.

Four independent exact-\(h\) records therefore start with dimension

\[
12.
\]

Now impose the three exact upper-score translations

\[
S_1-S_0=U,
\qquad
S_2-S_0=V,
\qquad
S_3-S_0=U+V.
\]

These are three scalar characteristic-zero equations.

On the generic score chart they are independent, so the synchronized exact
score parallelogram has

\[
\boxed{
d=12-3=9.
}
\tag{1}
\]

This is the same dimension seen in the CP92 four-record audit.

The eight divisor variables do not change (1).  They are an exact
reparameterization with eight quadratic reconstruction equations, not eight
new constraints.

---

## 2. Best possible q-codimension from the two derivatives

Each physical one-port derivative lies in

\[
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

Fixing one derivative value supplies at most two scalar equations modulo q.

The two-center synchronization gives two such fixed derivative equations,
one on the \(0\to U\) horizontal edge and one on the \(V\to V+U\) edge.

Thus the q-fibre has codimension at most

\[
\boxed{c_q=4}
\tag{2}
\]

inside the nine-dimensional exact variety.

Using a smaller actual rank only weakens the determinant divisibility, so
\(c_q=4\) is the most optimistic possible input for the naive method.

---

## 3. The fixed p-row pair contributes only one new normal direction

All four upper binary pairs lie in the same selected p-row.

Once the exact translations \(U,V\) are imposed, this is equivalent to one
base congruence

\[
S\equiv i\pmod p.
\tag{3}
\]

The lower p-row is then fixed automatically from

\[
S_{\rm lower}=S_{\rm upper}-h.
\]

It cannot be charged independently: the exact level \(h\) is already part
of the characteristic-zero variety.

Therefore the p-side contributes only

\[
\boxed{c_p=1.}
\tag{4}
\]

This is the four-record version of the same no-double-counting rule from the
older one-center determinant audit.

---

## 4. Ideal-order budget in dimension nine

Let \(\mathcal P_E\) be the restrictions to the nine-dimensional exact
parallelogram variety of integer polynomials of total degree at most \(E\).

For fixed algebraic degree,

\[
N(E)=cE^9+O(E^8).
\]

The total degree of a graded monomial basis has leading average

\[
\boxed{
S_{\rm arch}(E)
=
\left(\frac9{10}+o(1)\right)E N(E).
}
\tag{5}
\]

Thus an evaluation determinant on root coordinates of height at most \(B\)
has Hadamard bound

\[
|\Delta_E|
\le
B^{(9/10+o(1))E N(E)}.
\tag{6}
\]

For a codimension-\(c\) congruence subvariety in a smooth
nine-dimensional local chart, the average degree in the \(c\) normal
variables is

\[
\frac{c}{10}E+o(E).
\]

Hence the optimistic ideal-order divisibilities are

\[
S_q(E)
=
\left(\frac4{10}+o(1)\right)E N(E),
\tag{7}
\]

\[
S_p(E)
=
\left(\frac1{10}+o(1)\right)E N(E).
\tag{8}
\]

---

## 5. Critical p/q comparison

At the critical height,

\[
\log_B p
=
\log_B q
=
\frac12+o(1).
\]

Therefore the combined base-\(B\) exponent supplied by the two primes is at
most

\[
\begin{aligned}
\frac12
\left(
\frac4{10}+\frac1{10}
\right)
E N(E)
&=
\boxed{
\left(\frac14+o(1)\right)E N(E).
}
\end{aligned}
\tag{9}
\]

Compare with (5):

\[
\frac{1/4}{9/10}
=
\boxed{\frac5{18}}.
\tag{10}
\]

The standard determinant divisibility is therefore short by a factor

\[
\boxed{\frac{18}{5}}
\]

in the exponent.

Increasing \(E\) does not change this ratio.

---

## 6. Why divisor coordinates do not count as extra congruence normals

The exact identities

\[
\sigma_r\mid\Lambda(S+r),
\qquad
\tau_r\mid\Lambda(S+r-h)
\]

and the square-root reconstruction equations are characteristic-zero
arithmetic structure.

They are extremely useful for classifying an **already-lifted** component.

But simply adjoining
\[
\sigma_r,\tau_r,\Delta_{\sigma_r},\Delta_{\tau_r}
\]
as variables and their exact equations does not create new p/q ideal
directions.  It only reparameterizes the same nine-dimensional root
variety.

Likewise the outside-mask gcd theorem is not a p-adic vanishing order.

A successful determinant argument must use it to shrink an anisotropic box
or produce an actual extra divisibility before it enters the exponent
budget.

---

## 7. Relation to the one-prime cubic countermodel

C01 proves that the genuine q-native cubic one-port map already has
linear-size clean fixed-derivative fibres if the literal p-row / exact-h /
CRT-lift provenance is removed.

The present audit gives the complementary statement:

> merely adding the first p-row as one ordinary first-order congruence still
> does not numerically force characteristic-zero lifting by the standard
> determinant method.

Thus the missing mechanism is not “one more generic congruence”.

It must exploit the special arithmetic coupling of the exact score lifts and
the divisor supports.

---

## 8. Quantitative requirement for a repaired determinant

Within the same dimension-nine equal-box model, one would need effective
prime-weighted normal codimension \(>18/10\) at root-scale primes to beat
the archimedean \(9/10\) exponent after the factor \(1/2\) from
\(p,q=B^{1/2}\).

The current first-order budget is only

\[
\frac5{10}.
\]

Equivalently, the proof needs more than **three additional effective normal
digits** at root-scale strength, or an equivalent anisotropic reduction of
the archimedean exponent.

This makes the target for any proposed refinement falsifiable.

---

## 9. Updated route decision

**RULED OUT as an automatic closure:**

\[
\text{eight-divisor normal form}
+
\text{two q-derivative equations}
+
\text{one fixed p-row congruence}
\Longrightarrow
\text{exact carrier}
\]

via the standard equal-box determinant method.

**Still live:**

1. derive a deep \(q^2\) or \(p^2\) divisibility from the canonical lift;
2. use the p/q support grid to force exact divisor relations and reduce
   dimension;
3. construct a genuinely anisotropic determinant in divisor/square-root
   coordinates with a displayed improved height budget;
4. bypass determinant lifting via a direct mixed p/q incidence theorem.

No global STATUS.md or HANDOFF.md edit is made.
