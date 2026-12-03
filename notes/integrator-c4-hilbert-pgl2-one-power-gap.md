# Main integrator — Hilbert-valued PGL2 transfer pays the principal score-Ceva term and isolates exactly one missing n

**Status: PROVED global score-Hilbert placement for the genuine tangent-Ceva graph. The principal contribution is fifth-scale; the centered contribution is \(M^{o(1)}n^6\), exactly one factor \(n\) above target. The private C4 count and scalar eighth remain OPEN.**

A1 has completely solved the label-only tangent-Ceva graph: ordered distinct Cayley triples are \(G=PGL_2(\mathbf F_p)\), the Ceva adjacency has degree \(p^2\), and every nontrivial singular value is at most \(p\).

Its current note correctly warns that the characteristic-zero score hexagon must not be discarded. The score relation is nevertheless **not** an arbitrary entrywise mask. After parametrizing the six exact edge scores by
\[
(h,r,s),
\]
it is a literal common Hilbert coordinate.

Therefore the full PGL2 spectral theorem lifts verbatim to a Hilbert-valued score operator. This removes any need to apply the mixing estimate separately for every exact score triple.

The resulting ledger is sharp enough to identify the remaining loss: **one and only one power \(n\)**.

---

## 1. Exact score-Hilbert coordinate

Use the role-separated six edge spaces from 'c4-l2-role-separated-cayley-triangle-operator.md'.

For one genuine score-gradient \(K_4\), write
\[
d_{01}=h,\qquad d_{02}=h+r,\qquad d_{03}=h+s,
\]
\[
d_{12}=r,\qquad d_{13}=s,\qquad d_{23}=s-r.
\tag{1}
\]

Thus
\[
q:=(h,r,s)\in\mathbf Z^3
\tag{2}
\]
is a complete exact-score coordinate for the six edge rows.

Let
\[
G=PGL_2(\mathbf F_p)
\]
index ordered distinct Cayley label triples.

For a fixed role colouring define the star vector \(U(q,g)\) to be the number of actual ordered star edge triples
\[
(e_{01},e_{02},e_{03})
\]
whose exact scores are
\[
(h,h+r,h+s)
\]
and whose Cayley labels form the ordered triple \(g\tau_0\).

Define the companion vector \(V(q,k)\) analogously from
\[
(e_{12},e_{13},e_{23})
\]
with exact scores
\[
(r,s,s-r)
\]
and label triple \(k\tau_0\).

Physical multiplicities may be retained as nonnegative weights; the unweighted statement is enough for the present exponent ledger.

---

## 2. The exact Ceva count is one Hilbert-valued matrix coefficient

Let
\[
\mathcal A_{\rm Cev}
\]
be A1's label-only Ceva adjacency operator on \(\ell^2(G)\).

The exact score relation has already been absorbed into the common coordinate \(q\). Therefore the role-separated physical Ceva count is exactly
\[
\boxed{
N_{\rm Cev}
=
\left\langle
U,\,
(\mathcal A_{\rm Cev}\otimes I_{\ell^2(\mathbf Z^3)})V
\right\rangle.
}
\tag{3}
\]

There is no score summation outside the operator and no declaration that different score rows are orthogonal in the scalar output: they are the literal Hilbert coordinate on both sides of the same physical pairing.

Thus the score-gradient mask is an identity tensor factor, not an arbitrary Schur mask.

---

## 3. Centered PGL2 spectrum survives with no score loss

A1 proves
\[
\mathcal A_{\rm Cev}
=
\delta_p J_G+\mathcal A_0,
\qquad
\delta_p=\frac{p}{p^2-1},
\]
with
\[
\boxed{
\|\mathcal A_0\|_{2\to2}\le p.
}
\tag{4}
\]

Tensoring by the exact score Hilbert space changes no norm:
\[
\boxed{
\|\mathcal A_0\otimes I\|_{2\to2}\le p.
}
\tag{5}
\]

Hence the centered physical score-Ceva term satisfies
\[
\boxed{
|N_{\rm Cev}^{\rm ctr}|
\le
p\,\|U\|_2\|V\|_2.
}
\tag{6}
\]

This is the correct global use of the PGL2 theorem.

---

## 4. Star-side physical norm

Fix \((q,g)\).

Each of the three star states has both its exact nonzero integer score and its Cayley label. A1's fixed \((d,Z)\) theorem gives \(O_P(1)\) actual root-pair lifts in each role space. Thus
\[
U(q,g)=O_P(1).
\tag{7}
\]

Summing \(U(q,g)\) over all \((q,g)\) simply counts actual ordered star edge triples. There are at most
\[
n^2\cdot n^2\cdot n^2=n^6
\]
such triples.

Therefore
\[
\boxed{
\|U\|_2^2
\ll_P
\|U\|_1
\ll n^6,
\qquad
\|U\|_2\ll n^3.
}
\tag{8}
\]

Role colouring only changes the fixed constant.

---

## 5. Companion-side physical norm is only n^2

Fix \((q,k)\). Again, the three fixed \((d,Z)\) cells have only \(O_P(1)\) physical lifts, so
\[
V(q,k)=O_P(1).
\tag{9}
\]

To count all companion triples, choose
\[
e_{12},e_{13}
\]
freely. This costs at most \(n^4\).

Their exact scores \(r,s\) determine the required third score
\[
d_{23}=s-r.
\]

The exact nonzero binary cubic score row has only \(M^{o(1)}\) actual ordered lifts. The zero-score row is absent on the live role-separated private branch.

Hence
\[
\sum_{q,k}V(q,k)
\ll
M^{o(1)}n^4,
\]
and therefore
\[
\boxed{
\|V\|_2^2
\ll
M^{o(1)}n^4,
\qquad
\|V\|_2
\ll
M^{o(1)}n^2.
}
\tag{10}
\]

---

## 6. The centered score-Ceva error is exactly n^6

At the measuring prime
\[
p\asymp n,
\]
combine (6), (8), and (10):
\[
\boxed{
|N_{\rm Cev}^{\rm ctr}|
\ll
M^{o(1)}\,p\,n^3n^2
=
M^{o(1)}n^6.
}
\tag{11}
\]

The desired private-\(C_4\) absolute fifth scale is \(M^{o(1)}n^5\).

Thus the full score-aware PGL2 theorem misses by **exactly one power \(n\)**.

No additional loss remains from summing the common base score \(h\), summing the companion scores \(r,s\), exact score-row multiplicity, Cayley-label multiplicity, modular Ceva incidence, or role separation.

Any successful continuation needs exactly one additional \(n^{-1}\) from the physical switch/hollow structure.

---

## 7. The PGL2 principal term is already fifth-scale

The trivial PGL2 component is
\[
N_{\rm Cev}^{\rm prin}
=
\delta_p
\sum_q
U_1(q)V_1(q),
\tag{12}
\]
where
\[
U_1(q)=\sum_gU(q,g),
\qquad
V_1(q)=\sum_kV(q,k).
\]

For fixed \(q=(h,r,s)\), the three companion exact score rows
\[
r,\ s,\ s-r
\]
each have only \(M^{o(1)}\) actual root-pair lifts. Hence
\[
\boxed{
V_1(q)\le M^{o(1)}.
}
\tag{13}
\]

Also
\[
\sum_qU_1(q)\le n^6.
\tag{14}
\]

Therefore
\[
\boxed{
N_{\rm Cev}^{\rm prin}
\ll
\delta_p M^{o(1)}n^6
\ll
M^{o(1)}\frac{n^6}{p}
\ll
M^{o(1)}n^5.
}
\tag{15}
\]

So the principal label mode is completely paid.

---

## 8. Exact remaining theorem

The tangent-Ceva P0 can now be restated sharply.

On the centered PGL2 label space, the raw physical score-Hilbert vectors have sizes
\[
\|U\|_2\ll n^3,
\qquad
\|V\|_2\ll M^{o(1)}n^2.
\]

The label operator supplies the optimal
\[
p\asymp n
\]
nontrivial singular value.

To reach fifth scale one needs a further physical statement which replaces at least one of these norms by an \(n^{-1}\)-smaller effective norm, or gives the same gain in the pairing:
\[
\boxed{
\text{additional switch/hollow gain }n^{-1}.
}
\tag{16}
\]

The only available unused structure on the minimal bad branch is precisely the one A1 has isolated:

- the three actual switched levels \(t_i=h+\alpha_i\);
- each \(R_{t_i}\ge U\);
- the six broad rooted proper books;
- the twelve genuine missing incidence cells;
- the separate derivative-regular switch-grid condition when one is on that critical branch.

Thus another finite-field label expansion cannot improve (11).

---

## 9. Relation to the local Kummer square-root theorem

The local role-separated Kummer target
\[
\|K_\chi\|_{2\to2}\ll M^{o(1)}n
\]
would bypass (11) and close the Ceva branch directly.

The present theorem is complementary:

- it proves the complete **global label spectrum** is already optimal;
- it shows why label expansion alone still misses exactly \(n\);
- it identifies the missing local Kummer square-root as precisely the same one-power phenomenon in a different operator ordering.

Thus the two formulations agree on the exponent obstruction.

---

## 10. Guardrail

Do not apply the PGL2 mixing theorem separately for each \(q=(h,r,s)\) and then sum absolute values. Equation (3) is the stronger correct placement.

Conversely, do not infer fifth scale from (3)--(5) alone: the Hilbert-valued centered term is \(n^6\), not \(n^5\).

**Main scalar theorem remains OPEN.**
