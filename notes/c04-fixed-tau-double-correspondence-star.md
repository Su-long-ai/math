# C04 checkpoint 73 — near-sharp fixed-shift Cauchy forces a large double-correspondence star

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED stability amplification of checkpoint 70. Scalar eighth remains OPEN at the resulting physical star classification.

Checkpoint 70 proves a pairwise statement: if two center-pair word distributions
\[
\sigma_e=\mu_e*\nu_e,
\qquad
\sigma_f=\mu_f*\nu_f
\]
have no common group shift supporting large correlations on both ports, then
\[
\langle\sigma_e,\sigma_f\rangle
\]
is power below the \(K^3\) cross scale.

A no-saving fixed-\(\tau\) matching is much stronger than one bad pair.  Its synthesized norm is near the Cauchy maximum
\[
K^5
\]
with \(K\) center pairs.  This forces almost \(K^2\) center-pair pairs to be individually near-maximally correlated.

Consequently the terminal physical inverse can be upgraded from

> there exists one pair \(e,f\) with two large port correspondences

to

> there exists one anchor center pair \(e_0\) and
> \(K^{1-o(1)}\) distinct partner center pairs \(f\), each carrying,
> for one common group shift \(a_f\), simultaneous left/right
> \(K^{1-o(1)}\) bounded-degree physical correspondences.

This is a genuine **double-correspondence star** on the synchronized exact-\(h\) CRT book.

---

## 1. Dense fixed-shift setup

Work on one weighted-popular native shift \(\tau\) after the C02 regularization.

Let
\[
\mathcal M_\tau
\]
be the directed center matching, with
\[
m:=|\mathcal M_\tau|=K^{1-o(1)}.
\tag{1}
\]

After the standard dense outer refinement, every center pair \(e\in\mathcal M_\tau\) has
\[
|L_e|,|R_e|=K^{1-o(1)}.
\tag{2}
\]

The one-port physical label maps have point fibres
\[
D=M^{o(1)}.
\tag{3}
\]

Write
\[
\sigma_e=\mu_e*\nu_e
\]
on
\[
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

For exponent bookkeeping all \(K^{o(1)}\) and \(D\) factors below are absorbed into \(M^{o(1)}\).

---

## 2. Uniform cross-inner-product cap

For two center pairs \(e,f\), checkpoint 70 gives
\[
\langle\sigma_e,\sigma_f\rangle
=
\sum_a A_{ef}(a)B_{ef}(a),
\tag{4}
\]
where
\[
\sum_aA_{ef}(a)=|L_e||L_f|=K^{2-o(1)},
\]
\[
\sum_aB_{ef}(a)=|R_e||R_f|=K^{2-o(1)},
\tag{5}
\]
and the all-boundary point-fibre theorem gives
\[
A_{ef}(a),B_{ef}(a)\le DK=K^{1+o(1)}.
\tag{6}
\]

Hence
\[
\boxed{
\langle\sigma_e,\sigma_f\rangle
\le
K^{3+o(1)}.
}
\tag{7}
\]

The same bound includes \(e=f\), reproducing the center-pair Young scale.

---

## 3. Near-critical synthesis forces many large cross terms

Assume the fixed-\(\tau\) matching is genuinely no-saving:
\[
\boxed{
\left\|\sum_{e\in\mathcal M_\tau}\sigma_e\right\|_2^2
\ge
K^{5-o(1)}.
}
\tag{8}
\]

Expand:
\[
\left\|\sum_e\sigma_e\right\|_2^2
=
\sum_{e,f}
\langle\sigma_e,\sigma_f\rangle.
\tag{9}
\]

There are only
\[
m^2=K^{2+o(1)}
\]
ordered pairs and each term is at most \(K^{3+o(1)}\).

Fix any small \(\varepsilon>0\), and let
\[
\mathcal P_\varepsilon
=
\left\{
(e,f):
\langle\sigma_e,\sigma_f\rangle
\ge K^{3-\varepsilon}
\right\}.
\tag{10}
\]

Pairs outside \(\mathcal P_\varepsilon\) contribute at most
\[
m^2K^{3-\varepsilon}
=
K^{5-\varepsilon+o(1)},
\tag{11}
\]
which is power-smaller than (8).

Therefore the large pairs carry the critical mass.  Since every one is at most \(K^{3+o(1)}\),
\[
\boxed{
|\mathcal P_\varepsilon|
\ge
K^{2-o(1)}.
}
\tag{12}
\]

Thus the near-Cauchy state is dense in pairwise correlations.

---

## 4. Each large pair has a simultaneous double correspondence

Apply checkpoint 70 to one
\[
(e,f)\in\mathcal P_\varepsilon.
\]

If for every \(a\in G_q\)
\[
\min(A_{ef}(a),B_{ef}(a))
<
K^{1-2\varepsilon},
\]
the checkpoint-70 split gives
\[
\langle\sigma_e,\sigma_f\rangle
\ll
K^{3-2\varepsilon+o(1)},
\]
contradicting (10) for small fixed \(\varepsilon\) after harmless rescaling of constants.

Hence every pair in a \(K^{2-o(1)}\)-sized subfamily of \(\mathcal P_\varepsilon\) admits at least one group shift
\[
a=a(e,f)
\]
with
\[
\boxed{
A_{ef}(a)\ge K^{1-o(1)},
\qquad
B_{ef}(a)\ge K^{1-o(1)}.
}
\tag{13}
\]

Each relation in (13) is a bounded-degree physical correspondence graph, because its one-port labels have \(M^{o(1)}\) point fibres.

---

## 5. Extract one anchor with near-linear many partners

View the large-pair set from (12) as a directed graph on the
\[
m=K^{1-o(1)}
\]
center-pair vertices.

It has
\[
K^{2-o(1)}
\]
edges.

Average degree is therefore
\[
K^{1-o(1)}.
\]

So there exists one anchor center pair
\[
e_0\in\mathcal M_\tau
\]
with a partner set
\[
\mathcal F(e_0)
\]
satisfying
\[
\boxed{
|\mathcal F(e_0)|
=
K^{1-o(1)}.
}
\tag{14}
\]

For every
\[
f\in\mathcal F(e_0)
\]
there is a group shift
\[
a_f\in G_q
\]
such that simultaneously

\[
\boxed{
\#\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f\}
=
K^{1-o(1)},
}
\tag{15}
\]

\[
\boxed{
\#\{(u,u'):
\rho_{e_0}(u)\rho_f(u')^{-1}=a_f^{-1}\}
=
K^{1-o(1)}.
}
\tag{16}
\]

Because each fixed label cell has \(M^{o(1)}\) degree, these relations involve
\[
K^{1-o(1)}
\]
distinct outer records on each side.

So (15)--(16) are not repeated use of a few high-degree leaves.

---

## 6. Compatibility with the exact-integer inverses

All center pairs in
\[
\mathcal M_\tau
\]
lie in the same synchronized CRT strip:

- same two physical p-rows;
- same literal nonzero integer vertical level \(h\);
- same globally root-private q-column book;
- same native shift \(\tau\).

Therefore the entire star (14)--(16) also inherits checkpoint 72.

On the near-critical strip, after passing to a power-dominant subfamily if necessary, the anchor star coexists with one of:

1. an exact integer pair-score set
   \[
   \mathcal S_0
   \]
   of size \(K^{1-o(1)}\) and subpower/polynomial doubling, simultaneously on the lower row as \(\mathcal S_0-h\); or
2. polynomial effective lift-jump dispersion on the popular-shift energy.

Thus the terminal inverse is now not one isolated modular coincidence.  It is a large family of mutually synchronized physical correspondences plus exact integer structure.

---

## 7. Why this is stronger than the known finite-field controls

C08's \(p=23\) high-energy one-port slice and C01's constant-label modular center family can make **one** label distribution highly coherent.

They do not supply:

- one fixed exact nonzero integer \(h\);
- one fixed transverse p-row pair;
- one anchor center pair;
- \(K^{1-o(1)}\) distinct partner center pairs;
- and for every partner, simultaneous left/right \(K^{1-o(1)}\) correspondence graphs using the same group shift.

The star is therefore the first inverse object in this route which is genuinely multi-center, two-port and exact-strip at once.

---

## 8. Exact successor

Do not attack one correspondence edge at a time.

Fix the anchor
\[
e_0=(r_0,r_0')
\]
and vary
\[
f=(r,r')\in\mathcal F(e_0).
\]

After finite port/companion-role refinement, the two large relations (15)--(16) are bounded-degree algebraic correspondences whose coefficients depend algebraically on the four source chords of \(e_0,f\).

The next discriminating theorem should show one of:

1. **source-locus rigidity:** \(K^{1-o(1)}\) partner center pairs \(f\) admitting both large correspondences must lie on one fixed bounded-degree source locus;
2. **symmetry classification:** the only such source locus is a signed reflection/backtrack/shared-root family, excluded by root privacy/signed-root injectivity;
3. **exact-carrier lift:** combined with the checkpoint-72 exact score core, the source locus lifts to a characteristic-zero carrier paid by the cross-prime incidence theorem;
4. **growing countermodel:** construct an actual synchronized integer-\(h\), two-prime-private star, proving the spectral route sharp.

A theorem merely bounding one fixed target fibre is no longer sufficient.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
