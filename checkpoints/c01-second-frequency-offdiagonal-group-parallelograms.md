# C01 checkpoint — second-frequency excess is entirely off-diagonal additive–multiplicative parallelogram energy

**Status: PROVED exact Fourier reduction / diagonal part target-safe. Scalar eighth remains OPEN on the genuine off-diagonal rectangle mass.**

The current edge-uniform frontier is the second frequency moment of the
genuine same-frequency two-port transform.

Let
\[
G=\mathbf F_p^+\times \mathbf F_p^\times
\]
with group law
\[
(S,P)\cdot(S',P')=(S+S',PP').
\]

After all legitimate physical row/center placement has been performed, write
one scalar spectral amplitude in the form
\[
\boxed{
B_{\xi,\chi}
=
\sum_{\ell\in G}
A_\ell\,
e_p(\xi S_\ell)\chi(P_\ell),
}
\tag{1}
\]
where \(A_\ell\) is the coherent physical coefficient in the joint
additive–multiplicative label cell
\[
\ell=(S_\ell,P_\ell).
\]

No positivity of \(A_\ell\) is assumed.

Put
\[
\boxed{
M_2=\sum_{\ell\in G}|A_\ell|^2.
}
\tag{2}
\]

Then finite-group orthogonality gives the exact fourth-moment identity
\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}|B_{\xi,\chi}|^4
=
\sum_{\ell_1\ell_2=\ell_3\ell_4}
A_{\ell_1}A_{\ell_2}
\overline{A_{\ell_3}A_{\ell_4}}.
}
\tag{3}
\]

The two trivial pairings
\[
(\ell_1,\ell_2)=(\ell_3,\ell_4)
\]
and
\[
(\ell_1,\ell_2)=(\ell_4,\ell_3)
\]
contribute exactly
\[
\boxed{
2M_2^2-\sum_\ell|A_\ell|^4
\le2M_2^2.
}
\tag{4}
\]

Therefore every fixed-power excess beyond the desired second-frequency
scale is carried entirely by **genuine off-diagonal group parallelograms**
\[
\boxed{
\ell_1\ell_2=\ell_3\ell_4
}
\tag{5}
\]
which are not one of the two trivial pairings.

In coordinates, the surviving relation is
\[
\boxed{
S_1+S_2=S_3+S_4,
\qquad
P_1P_2=P_3P_4.
}
\tag{6}
\]

Thus the exact remaining edge-uniform problem is no longer “frequency
concentration” as an abstract analytic phrase.  It is a weighted physical
rectangle problem in
\[
\mathbf F_p^+\times\mathbf F_p^\times.
\]

On the C07 first-moment scale
\[
M_2\ll M^{o(1)}K_t^2,
\tag{7}
\]
the trivial part is already
\[
\boxed{
O(M^{o(1)}K_t^4),
}
\tag{8}
\]
which is precisely the desired edge-uniform second-moment scale.

Hence any remaining factor
\[
p=n^{2+o(1)}
\]
must come from the off-diagonal sum in (3).

---

## 1. Exact orthogonality

Let
\[
\gamma_{\xi,\chi}(S,P)
=
e_p(\xi S)\chi(P)
\]
be the characters of \(G\).

Expand
\[
|B_{\xi,\chi}|^4
=
\sum_{\ell_1,\ell_2,\ell_3,\ell_4}
A_{\ell_1}A_{\ell_2}
\overline{A_{\ell_3}A_{\ell_4}}
\,
\gamma_{\xi,\chi}
\!\left(
\ell_1\ell_2\ell_3^{-1}\ell_4^{-1}
\right).
\]

Average over all
\[
|G|=p(p-1)
\]
characters.  Orthogonality leaves exactly
\[
\ell_1\ell_2=\ell_3\ell_4,
\]
proving (3).

No second voltage projector or extra normalization is inserted here; this
is only the fourth moment of the one already-physical frequency family.

---

## 2. Trivial pairing contribution

Define
\[
\mathcal D_1
=
\{(\ell_1,\ell_2,\ell_3,\ell_4):
\ell_1=\ell_3,\ \ell_2=\ell_4\},
\]
\[
\mathcal D_2
=
\{(\ell_1,\ell_2,\ell_3,\ell_4):
\ell_1=\ell_4,\ \ell_2=\ell_3\}.
\]

On \(\mathcal D_1\),
\[
A_{\ell_1}A_{\ell_2}
\overline{A_{\ell_1}A_{\ell_2}}
=
|A_{\ell_1}|^2|A_{\ell_2}|^2,
\]
so
\[
\sum_{\mathcal D_1}=M_2^2.
\]

The same holds for \(\mathcal D_2\).

Their intersection is
\[
\ell_1=\ell_2=\ell_3=\ell_4
\]
and contributes
\[
\sum_\ell|A_\ell|^4.
\]

Hence the union contributes exactly (4).

This calculation permits arbitrary complex physical coefficients.

---

## 3. Target-safe matching / forest boundary

Suppose the physical carrier has no nontrivial joint-label parallelograms:
every solution of (5) is one of the two trivial pairings.

Then
\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}|B_{\xi,\chi}|^4
\le2M_2^2.
}
\tag{9}
\]

Combining with the C07 first-moment placement
\[
M_2\ll M^{o(1)}K_t^2
\]
gives
\[
\boxed{
\mathbb E_{\xi,\chi}|B_{\xi,\chi}|^4
\ll
M^{o(1)}K_t^4.
}
\tag{10}
\]

Thus the sharp matching/forest controls are automatically accepted.
A second-frequency obstruction must contain true label rectangles.

This is the correct analogue of the C04 principle that a matching has no
genuine \(C_4\) mass.

---

## 4. Off-diagonal rectangle mass

Let
\[
\mathcal R_{\rm off}
=
\{
(\ell_1,\ell_2,\ell_3,\ell_4):
\ell_1\ell_2=\ell_3\ell_4
\}
\setminus
(\mathcal D_1\cup\mathcal D_2).
\]

Define
\[
\boxed{
Q_G
=
\sum_{\mathcal R_{\rm off}}
A_{\ell_1}A_{\ell_2}
\overline{A_{\ell_3}A_{\ell_4}}.
}
\tag{11}
\]

Then exactly
\[
\boxed{
\mathbb E_{\xi,\chi}|B_{\xi,\chi}|^4
=
2M_2^2-\sum_\ell|A_\ell|^4+Q_G.
}
\tag{12}
\]

Although individual terms of \(Q_G\) may be complex, the whole right side
is real.  Therefore if
\[
\mathbb E|B|^4
\ge
n^\eta M_2^2
\]
for fixed \(\eta>0\), then
\[
\boxed{
\Re Q_G
\ge
n^{\eta-o(1)}M_2^2.
}
\tag{13}
\]

So a fixed-power spectral spike forces a quantitatively large **signed**
off-diagonal rectangle sum, not merely a large support set.

---

## 5. Physical interpretation

For the C02/C07 two-port Sidon map, one label is
\[
\ell=(S,P),
\]
where schematically
\[
S=uc+vd
\]
is the genuine shared-voltage additive coordinate and
\[
P=
\Lambda(c)^{\varepsilon_1}
\Lambda(d)^{\varepsilon_2}
\]
is the actual quotient-character coordinate.

Therefore a nontrivial rectangle is four physical two-port states obeying
simultaneously
\[
u(c_1+c_2-c_3-c_4)
+
v(d_1+d_2-d_3-d_4)
=0
\tag{14}
\]
and
\[
\prod_{i=1}^2
\Lambda(c_i)^{\varepsilon_1}
\Lambda(d_i)^{\varepsilon_2}
=
\prod_{i=3}^4
\Lambda(c_i)^{\varepsilon_1}
\Lambda(d_i)^{\varepsilon_2}.
\tag{15}
\]

The row, center, boundary and exact-\(t\) provenance remains attached to
the coefficient \(A_\ell\); it has not been erased by (3).

Thus (11) is the spectral form of the true physical rectangle/cycle surplus
that the global proof must attack.

---

## 6. Relation to C04

C04's weighted codegree theorem says, abstractly, that excess over the
matching-scale Hilbert mass must become genuine \(C_4\) rectangle mass.

Equation (12) is the exact Fourier-group version of the same principle.

The two rectangles are not automatically identical:

- C04's vertices are refined physical states;
- here the vertices are additive–multiplicative spectral labels.

Therefore one may not simply substitute the C04 theorem as a black box.

The correct next interface is:

> lift a nontrivial spectral-label parallelogram back to four physical
> two-port states while retaining the common center/row information, and
> prove that a power-large \(Q_G\) produces either
> (i) a genuine refined C04 \(C_4\), or
> (ii) a physical cycle/theta on which the joint voltage/character phase is
> a coboundary.

The latter is precisely where the C01 Heisenberg/non-coboundary return
invariants can enter.

---

## 7. Why another single-label fibre cannot solve this

Every individual label cell may have constant or subpower physical fibre
and \(Q_G\) can still be large by using many distinct labels arranged in
parallelograms.

This is exactly compatible with:

- C07's one-port and two-port bounded joint-label fibres;
- C01's aggregate-center generic finite map;
- the abstract one-frequency extremizer.

So the successor must control **relations among four labels**, not improve
one-label multiplicity.

---

## 8. Exact successor

Expand the physical coefficient \(A_\ell\) by its true center/row state.
For one nontrivial relation
\[
\ell_1\ell_2=\ell_3\ell_4,
\]
classify the four center states.

First target:

\[
\boxed{
\text{if two of the four physical states share one center and the other
two share a second center, then the label parallelogram forces a genuine
two-center return word with joint }(H,\nu)=(0,1).
}
\]

If true, C01/C07's fixed-center pair-state theorem and the aggregate-center
generic theorem reduce the corresponding rectangle to the already-isolated
critical locus.

If the center pattern is fully distinct, use C04's rectangle-rich / A05
cycle extraction rather than another local fibre theorem.

No global STATUS.md or HANDOFF.md edit is made.
