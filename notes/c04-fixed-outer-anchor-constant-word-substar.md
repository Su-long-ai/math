# C04 checkpoint 77 — a critical correspondence star contains a fixed-outer-anchor constant-word substar

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED fixed physical outer-anchor refinement of checkpoint 73. Scalar eighth remains OPEN.

Checkpoint 73 produces one anchor center-pair
\[
e_0
\]
and a partner family
\[
\mathcal F,\qquad |\mathcal F|=K^{1-o(1)},
\]
such that for every
\[
f\in\mathcal F
\]
there is one group shift
\[
a_f\in G_q
=
\mathbf F_q\times\mathbf F_q^\times
\]
with simultaneous large one-port correspondences
\[
A_{e_0,f}(a_f)=K^{1-o(1)},
\qquad
B_{e_0,f}(a_f)=K^{1-o(1)}.
\tag{1}
\]

The current CRT bridge is a complete root-private two-port reservoir: after
the finite role split, a left leaf and a right leaf may be combined into the
genuine word except for only the already-removed diagonal/finite conflicts.

This checkpoint proves that one may fix **the same two physical outer leaves**
for the anchor center-pair across a near-linear family of partners.

There exist
\[
s_0,\ u_0
\]
in the physical book and a subfamily
\[
\mathcal F_0\subset\mathcal F,
\qquad
|\mathcal F_0|=K^{1-o(1)},
\tag{2}
\]
such that for every
\[
f\in\mathcal F_0
\]
there are partner leaves
\[
s_f',\ u_f'
\]
satisfying
\[
\ell_{e_0}(s_0)\ell_f(s_f')^{-1}=a_f,
\tag{3}
\]
\[
\rho_{e_0}(u_0)\rho_f(u_f')^{-1}=a_f^{-1}.
\tag{4}
\]

Multiplying (3)--(4) eliminates the partner-dependent shift:
\[
\boxed{
\ell_f(s_f')\rho_f(u_f')
=
\ell_{e_0}(s_0)\rho_{e_0}(u_0)
=:g_*.
}
\tag{5}
\]

Thus every partner \(f\in\mathcal F_0\) supports one genuine two-port word
with exactly the **same physical joint word label**
\[
g_*=(H_*,\nu_*).
\]

This is a new fixed-anchor normal form for the terminal inverse:

\[
\boxed{
\text{one fixed anchor center-pair}
+
\text{one fixed physical left outer}
+
\text{one fixed physical right outer}
+
K^{1-o(1)}
\text{ partner center-pairs closing to one word label}.
}
\tag{6}
\]

The exact-\(h\), fixed-p-row, CRT and root-private provenance is unchanged.

---

## 1. Left and right incidence graphs

For every partner
\[
f\in\mathcal F
\]
let
\[
\mathcal A_f
=
\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a_f\},
\tag{7}
\]
\[
\mathcal B_f
=
\{(u,u'):
\rho_{e_0}(u)\rho_f(u')^{-1}=a_f^{-1}\}.
\tag{8}
\]

Checkpoint 73 gives
\[
|\mathcal A_f|,|\mathcal B_f|
\ge
K^{1-o(1)}.
\tag{9}
\]

The all-boundary one-port fibre theorem gives
\[
M^{o(1)}
\]
degree on both sides, so the number of distinct anchor-side leaves used by
each relation is also
\[
K^{1-o(1)}.
\tag{10}
\]

Define
\[
L_f
=
\{s:\exists s'\ (s,s')\in\mathcal A_f\},
\]
\[
R_f
=
\{u:\exists u'\ (u,u')\in\mathcal B_f\}.
\]
Then
\[
|L_f|,|R_f|=K^{1-o(1)}.
\tag{11}
\]

---

## 2. Count partner--left--right triples

Consider
\[
\mathcal T
=
\{
(f,s,u):
f\in\mathcal F,\ 
s\in L_f,\ 
u\in R_f
\}.
\]

By (11),
\[
\begin{aligned}
|\mathcal T|
&=
\sum_{f\in\mathcal F}|L_f||R_f|\\
&=
K^{1-o(1)}
\cdot
K^{1-o(1)}
\cdot
K^{1-o(1)}\\
&=
\boxed{
K^{3-o(1)}.
}
\end{aligned}
\tag{12}
\]

The anchor book has only
\[
K^{1+o(1)}
\]
possible left leaves and
\[
K^{1+o(1)}
\]
possible right leaves.

Therefore there are only
\[
K^{2+o(1)}
\]
ordered anchor-side pairs
\[
(s,u).
\]

Pigeonhole (12) gives one
\[
(s_0,u_0)
\]
for which
\[
\boxed{
\#\{f\in\mathcal F:
s_0\in L_f,\ u_0\in R_f\}
=
K^{1-o(1)}.
}
\tag{13}
\]

Call this partner set
\[
\mathcal F_0.
\]

---

## 3. Remove the finite invalid word cases

The CRT heavy book is globally root-private.

The fixed anchor center-pair \(e_0\) uses only a constant number of records.
The invalid possibilities

- \(s_0=u_0\);
- one of \(s_0,u_0\) equals a center record;
- one of the finitely many deterministic port-role conflicts

remove only a fixed number of anchor-side choices.

If the pigeonholed pair in (13) is invalid, repeat the average over the
valid ordered pairs only.  Since each \(L_f,R_f\) has
\(K^{1-o(1)}\) leaves, deleting a bounded menu changes no exponent.

Thus we may assume
\[
(e_0;s_0,u_0)
\]
is one genuine two-port word.

Likewise, for each retained partner \(f\), choose one
\[
s_f'
\]
with
\[
(s_0,s_f')\in\mathcal A_f
\]
and one
\[
u_f'
\]
with
\[
(u_0,u_f')\in\mathcal B_f.
\]

The complete root-private reservoir makes
\[
(f;s_f',u_f')
\]
a genuine word after deleting only another bounded conflict menu.

The surviving partner count remains
\[
K^{1-o(1)}.
\]

---

## 4. The group shift cancels exactly

From the left relation,
\[
\ell_{e_0}(s_0)
=
a_f\,\ell_f(s_f').
\tag{14}
\]

From the right relation,
\[
\rho_{e_0}(u_0)
=
a_f^{-1}\rho_f(u_f').
\tag{15}
\]

Multiply in the abelian physical label group \(G_q\):
\[
\ell_{e_0}(s_0)\rho_{e_0}(u_0)
=
\ell_f(s_f')\rho_f(u_f').
\tag{16}
\]

Define
\[
g_*
=
\ell_{e_0}(s_0)\rho_{e_0}(u_0).
\]

Then every retained partner satisfies
\[
\boxed{
\Lambda_f(s_f',u_f')
=
g_*.
}
\tag{17}
\]

In the additive/multiplicative coordinates this means
\[
\boxed{
H_{\rm word}(f;s_f',u_f')=H_*,
\qquad
\nu_{\rm word}(f;s_f',u_f')=\nu_*.
}
\tag{18}
\]

No independent second character or voltage projector has been created:
(18) is a deterministic consequence of the same physical group shift
already forced by criticality.

---

## 5. Compatibility with checkpoints 74--76

If checkpoint 74 is on its repeated exact-translation branch, we may
intersect \(\mathcal F_0\) with the repeated-\(T_*\) substar.

If the repeated-\(T_*\) substar is the power-dominant branch under
consideration, the same argument gives, after adjusting the small exponent
budget,
\[
K^{1-\eta-o(1)}
\]
partners which simultaneously satisfy

- one fixed exact horizontal translation \(T_*\);
- one fixed CRT wrap / lift jump;
- the fixed anchor outer pair \((s_0,u_0)\);
- one common word label \(g_*\).

Thus the nonpure graph/isogeny payment theorem of checkpoint 76 is now
waiting only for a **source-recovery / characteristic-zero lift** from this
fixed-anchor constant-word family.

---

## 6. Why this is stronger than the old word collision

A generic large
\[
(H,\nu)
\]
cell may contain many words with all three records moving.

Checkpoint 77 freezes:

- the anchor center-pair;
- the anchor left outer record;
- the anchor right outer record.

Only the partner center-pair and its two closing outer leaves move.

This is exactly the type of shared physical-anchor configuration required
by the newest cross-prime private-prime constructions: one may now attach
arithmetic marks to actual fixed corners rather than conjecturing that many
words share them.

The remaining problem is no longer to create a common anchor.

It is to exploit the fixed anchor arithmetically.

---

## 7. Exact successor

Use the fixed word
\[
W_0=(e_0;s_0,u_0)
\]
as the physical anchor.

For every partner word
\[
W_f=(f;s_f',u_f')
\]
we have the same
\[
(H_*,\nu_*).
\]

The next theorem should combine this with one of:

1. the new true fixed-anchor private-prime forest;
2. the repeated exact \(T_*\) / lift-jump branch from checkpoint 74;
3. main's generic center-recovery map once one legal absolute score
   coordinate is recovered.

A successful source-recovery theorem needs only show
\[
\boxed{
\text{fixed }W_0,\ (H_*,\nu_*),\ T_*
\Longrightarrow
M^{o(1)}
\text{ partner center states}
}
\]
on a power-dominant branch.

That would contradict the
\[
K^{1-\eta-o(1)}
\]
partners in the fixed-anchor substar.

If this implication is false, the resulting explicit physical family is
the sharp next countermodel.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
