# C04 checkpoint 70 — near-sharp fixed-shift synthesis forces two simultaneous large port correspondences

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED deterministic stability/inverse theorem for the final fixed-\(\tau\) matching Cauchy loss. Scalar eighth remains OPEN only on the resulting double-correspondence physical inverse.

C02 has now fully typed the complete synchronized CRT reservoir at word level.

For one native center shift \(\tau\), the center pairs
\[
e=(r,r')
\]
form a directed matching \(\mathcal M_\tau\).  For one center pair the genuine two-port word label factors in
\[
G_q=\mathbf F_q\times\mathbf F_q^\times
\]
as
\[
\Lambda_e(s,u)=\ell_e(s)\rho_e(u).
\tag{1}
\]

The all-boundary physical theorem gives subpower point fibres for each one-port map:
\[
\sup_g \#\{s:\ell_e(s)=g\}\le D,
\qquad
\sup_g \#\{u:\rho_e(u)=g\}\le D,
\qquad
D=M^{o(1)}.
\tag{2}
\]

Young then gives the center-pair-retained \(K^{-1}\) saving, but Cauchy over the \(K\) center pairs in one fixed-\(\tau\) matching can lose exactly that factor.

This checkpoint identifies the **only** way that loss can be sharp.

On any dyadic dense part with
\[
|L_e|,|R_e|\asymp K,
\tag{3}
\]
if there is no pair of distinct center pairs \(e,f\in\mathcal M_\tau\) and no group shift \(a\in G_q\) for which **both**
\[
\#\{(s,s'):\ell_e(s)\ell_f(s')^{-1}=a\}
\tag{4}
\]
and
\[
\#\{(u,u'):\rho_e(u)\rho_f(u')^{-1}=a^{-1}\}
\tag{5}
\]
are at least \(K^{1-\varepsilon}\), then the fixed-\(\tau\) synthesis gains
\[
K^{-\varepsilon+o(1)}
\]
over Cauchy.

Equivalently:

\[
\boxed{
\text{failure of fixed-power better-than-Cauchy}
\Longrightarrow
\text{two simultaneous }K^{1-o(1)}
\text{ shifted port correspondences}.
}
\tag{6}
\]

This is the precise companion-aware physical inverse left by the C02 criticality theorem.  No stronger local target fibre is required.

---

## 1. One-port counting measures

Fix a dense center pair
\[
e=(r,r').
\]

Define the left and right positive counting measures on \(G_q\):
\[
\mu_e(g)
=
\#\{s\in L_e:\ell_e(s)=g\},
\tag{7}
\]
\[
\nu_e(g)
=
\#\{u\in R_e:\rho_e(u)=g\}.
\tag{8}
\]

By the all-boundary relative-label fibre theorem,
\[
\boxed{
\|\mu_e\|_\infty,\|\nu_e\|_\infty\le D.
}
\tag{9}
\]

The word-label distribution is
\[
\sigma_e=\mu_e*\nu_e,
\tag{10}
\]
up to deletion of the positive \(s=u\) diagonal, which only decreases every cell.

On the dense dyadic part,
\[
\|\mu_e\|_1,\|\nu_e\|_1\asymp K.
\tag{11}
\]

---

## 2. Cross-correlations between two center pairs

Take two distinct center pairs
\[
e,f\in\mathcal M_\tau.
\]

For \(a\in G_q\), define
\[
A_{e,f}(a)
=
\sum_g
\mu_e(g)\mu_f(a^{-1}g),
\tag{12}
\]
\[
B_{e,f}(a)
=
\sum_g
\nu_e(g)\nu_f(ag).
\tag{13}
\]

Thus \(A_{e,f}(a)\) is exactly the number of ordered outer pairs \((s,s')\) satisfying
\[
\ell_e(s)\ell_f(s')^{-1}=a,
\]
and \(B_{e,f}(a)\) is the number of \((u,u')\) satisfying the inverse shift relation.

By (9),
\[
\boxed{
A_{e,f}(a),B_{e,f}(a)\le DK.
}
\tag{14}
\]

Also
\[
\boxed{
\sum_a A_{e,f}(a)
=
|L_e||L_f|
\asymp K^2,
}
\tag{15}
\]
and similarly
\[
\sum_aB_{e,f}(a)\asymp K^2.
\tag{16}
\]

---

## 3. Exact factorization of the cross inner product

Because \(G_q\) is abelian,
\[
\begin{aligned}
\langle \sigma_e,\sigma_f\rangle
&=
\sum_x
(\mu_e*\nu_e)(x)
(\mu_f*\nu_f)(x)\\
&=
\boxed{
\sum_{a\in G_q}
A_{e,f}(a)B_{e,f}(a).
}
\end{aligned}
\tag{17}
\]

This is only a rearrangement of
\[
g_1h_1=g_2h_2
\quad\Longleftrightarrow\quad
g_1g_2^{-1}=h_2h_1^{-1}.
\]

So the fixed-\(\tau\) Cauchy loss is controlled by **the same shift \(a\)** appearing on both physical ports.

That shared shift is the extra synchronization absent from a one-port sharpness example.

---

## 4. No double-large shift gives a strict cross-inner-product bound

Fix
\[
0<\varepsilon<1.
\]

Assume that for this pair \(e\ne f\), every \(a\in G_q\) satisfies
\[
\min(A_{e,f}(a),B_{e,f}(a))
<
K^{1-\varepsilon}.
\tag{18}
\]

Split the sum (17) according to which factor is small.

On the set
\[
A_{e,f}(a)<K^{1-\varepsilon},
\]
\[
\sum_aA_{e,f}(a)B_{e,f}(a)
\le
K^{1-\varepsilon}
\sum_aB_{e,f}(a)
\ll
K^{3-\varepsilon}.
\tag{19}
\]

On the complementary set, (18) forces
\[
B_{e,f}(a)<K^{1-\varepsilon},
\]
and therefore
\[
\sum_aA_{e,f}(a)B_{e,f}(a)
\le
K^{1-\varepsilon}
\sum_aA_{e,f}(a)
\ll
K^{3-\varepsilon}.
\tag{20}
\]

Hence
\[
\boxed{
\langle\sigma_e,\sigma_f\rangle
\ll
K^{3-\varepsilon}.
}
\tag{21}
\]

The subpower fibre constant \(D\) is not even needed in (21); it will matter only in the physical interpretation of a large correspondence.

---

## 5. Sum one fixed-\(\tau\) matching

Let
\[
m=|\mathcal M_\tau|\le K.
\]

The synthesized label measure is
\[
\Sigma_\tau=\sum_{e\in\mathcal M_\tau}\sigma_e.
\]

Expand:
\[
\|\Sigma_\tau\|_2^2
=
\sum_e\|\sigma_e\|_2^2
+
\sum_{e\ne f}
\langle\sigma_e,\sigma_f\rangle.
\tag{22}
\]

Young and (9),(11) give
\[
\|\sigma_e\|_2^2
\ll
DK^3.
\tag{23}
\]

If every distinct pair \(e,f\) obeys the no-double-large hypothesis (18), then by (21)
\[
\boxed{
\|\Sigma_\tau\|_2^2
\ll
D mK^3
+
m^2K^{3-\varepsilon}.
}
\tag{24}
\]

For
\[
m\asymp K,
\]
this is
\[
\boxed{
\|\Sigma_\tau\|_2^2
\ll
M^{o(1)}
\left(
K^4+K^{5-\varepsilon}
\right).
}
\tag{25}
\]

The black-box Cauchy scale is
\[
K\sum_e\|\sigma_e\|_2^2
\asymp
M^{o(1)}K^5.
\tag{26}
\]

Therefore (25) saves
\[
\boxed{
K^{-\min(\varepsilon,1)+o(1)}
}
\tag{27}
\]
on the power-dominant part.

The reciprocal-row word weight is constant up to \(M^{o(1)}\) on the canonical dyadic strip, so multiplying (24)--(27) by the common \(G^{-16}\) factor gives the exact weighted statement.

---

## 6. Contrapositive: the final physical inverse

Suppose instead that the fixed-\(\tau\) matching synthesis is not power-better than Cauchy.

Then for every fixed \(\varepsilon>0\) small enough, on a power-dominant dyadic part there must exist
\[
e\ne f\in\mathcal M_\tau
\]
and
\[
a\in G_q
\]
with
\[
\boxed{
A_{e,f}(a)\ge K^{1-\varepsilon},
\qquad
B_{e,f}(a)\ge K^{1-\varepsilon}.
}
\tag{28}
\]

By the all-boundary fibre theorem each graph in (28) has maximum degree
\[
M^{o(1)}.
\]

Thus (28) is not concentration on a few outer records.  It consists of
\[
K^{1-\varepsilon-o(1)}
\]
essentially distinct outer records on each shore, joined by two bounded-degree physical correspondences.

The two correspondences use

- the **same two center pairs** \(e,f\);
- the **same group shift** \(a\) (inverse orientation on the second port);
- records from the **same exact nonzero \(h\)** synchronized CRT book;
- genuine companion chords;
- the globally root-private support.

This is much stronger than the C08 one-port \(p=23\) high-energy witness, which supplies only one port and no synchronized companion correspondence.

---

## 7. Why this is now the right algebraic target

C02's critical abstract subgroup model can realize (28) because it assigns the two port maps independently.

The physical CRT book cannot choose the two correspondences independently: both ports of every outer record come from one genuine four-root exact-\(h\) record, and all centers/outers lie on the same synchronized two-row CRT source.

So the final C04 problem is no longer

> prove another fixed \((H,Q)\) target fibre.

That is already done.

It is:

> classify or pay two simultaneous \(K^{1-o(1)}\) shifted relative-label correspondences generated by the same pair of center-pairs on the two companion ports of one synchronized exact-\(h\) CRT book.

If no such double correspondence exists, (27) closes the fixed-\(\tau\) synthesis with a fixed power.

If it exists, its two bounded-degree correspondence graphs are the exact candidate carrier to test against:

- cross-prime rich-carrier incidence;
- integer-lift zero-curl geometry;
- or a genuine physical symmetry (reflection/backtrack), which the signed-root-injective/root-private support may already exclude.

---

## 8. Successor

Take a hypothetical double correspondence (28).

After finite role refinement, write the four center source chords explicitly and eliminate the two target companion chords from
\[
\ell_e(s)=a\,\ell_f(s'),
\qquad
\rho_e(u)=a^{-1}\rho_f(u').
\]

The next discriminating theorem should be one of:

1. **symmetry classification:** a \(K^{1-o(1)}\) correspondence forces an exact source symmetry (signed reflection / shared root / backtrack), already excluded on the canonical support;
2. **exact-carrier extraction:** the correspondence forces \(K^{1-o(1)}\) actual book records onto one bounded-degree characteristic-zero carrier, paid by the cross-prime incidence theorem;
3. **countermodel:** construct a genuine synchronized exact-\(h\) CRT family realizing both correspondences, proving the spectral route is sharp.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
