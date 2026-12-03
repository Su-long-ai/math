# C04 checkpoint 11 — rooted witness fan: many row colors or a paid two-center translation operator

**Status.** PROVED successor to checkpoint 10's rooted branch.

Start with the rooted alternative from checkpoint 10:
- one fixed central chord \(c_*\);
- \(m\) distinct exact carries \(t_i\);
- central partner chords \(c_i\), pairwise endpoint-disjoint;
- other-row records
  \[
  s_i=(d_i,d_i');
  \]
- one fixed physical root \(r_*\notin V(c_*)\) occurring in all \(s_i\) in the same physical endpoint role.

Here
\[
m\gg L^{1/2},
\]
so on the A05 scale
\[
m\ge n^{\delta/4-o(1)}.
\]

## 1. The rooted chord and its row color

After the fixed role choice, suppose
\[
r_*\in d_i.
\]
Write the row of \(d_i,d_i'\) as
\[
h_i\pmod p.
\]

On A01's cleaned first-prime core, the score map is injective in either endpoint role. Therefore, with \(r_*\) fixed, prescribing \(h_i\) determines the other endpoint of \(d_i\) uniquely, hence determines the rooted physical chord itself:
\[
\boxed{
(r_*,h_i)\longmapsto d_i
\quad\text{has fibre }1
}
\tag{1}
\]
up to the already-fixed orientation/core constant.

Let
\[
H=\#\{h_i:1\le i\le m\}.
\]

## 2. Square-root row-color dichotomy

Either

### Branch A — many rooted row colors
\[
\boxed{
H\ge m^{1/2},
}
\tag{2}
\]
so the fixed physical root \(r_*\) is incident to at least \(m^{1/2}\) distinct genuine first-prime score-row colors;

or

### Branch B — one rooted chord repeats
some fixed row \(h_*\) occurs on at least
\[
\frac mH>m^{1/2}
\]
indices. By (1), the rooted chord itself is then fixed:
\[
\boxed{
d_i=d_*
}
\tag{3}
\]
on a subfamily of size
\[
m_*\gg m^{1/2}.
\tag{4}
\]

Since the carries \(t_i\) are distinct, the partner chords \(d_i'\) in (3) are automatically distinct.

On the original A05 scale, both surviving subbranches have size at least
\[
n^{\delta/8-o(1)}.
\]

## 3. Two fixed centers force one exact cross-row translation

Use the orientation
\[
t_i
=
\omega(c_*)-\omega(c_i)
=
\omega(d_*)-\omega(d_i').
\tag{5}
\]
Rearranging:
\[
\boxed{
\omega(c_i)-\omega(d_i')
=
\omega(c_*)-\omega(d_*)
=:\Delta_*.
}
\tag{6}
\]

The two rows are fixed:
\[
c_i\in\mathcal R_{g_*},
\qquad
d_i'\in\mathcal R_{h_*},
\qquad
h_*\ne g_*.
\]

Thus the entire repeated-two-center family lies in the exact translation graph
\[
\Gamma_{\Delta_*}
=
\{(c,d)\in
\mathcal R_{g_*}\times\mathcal R_{h_*}:
\omega(c)-\omega(d)=\Delta_*\}.
\tag{7}
\]

## 4. The exact translation graph has subpower degree on both sides

Fix one chord \(c\). Equation (7) prescribes the exact integer cubic score
\[
\omega(d)=\omega(c)-\Delta_*.
\]
The binary cubic-difference lift theorem gives
\[
\#\{d\in A^2:\omega(d)=m\}
\le M^{o(1)}
\]
uniformly in nonzero or zero \(m\), after the usual separately paid degenerate cases.

Therefore
\[
\deg_{\Gamma_{\Delta_*}}(c)\le D,
\qquad
D=M^{o(1)}.
\tag{8}
\]
The same argument with \(c,d\) reversed gives
\[
\deg_{\Gamma_{\Delta_*}}(d)\le D.
\tag{9}
\]

Hence every matrix \(K\) supported on \(\Gamma_{\Delta_*}\), with entries of modulus at most one, satisfies
\[
\boxed{
\|K\|_{\ell^2(\mathcal R_{h_*})\to
\ell^2(\mathcal R_{g_*})}
\le D=M^{o(1)}.
}
\tag{10}
\]

This is a genuine Schur operator theorem, not merely a bound on the number of selected witnesses.

## 5. The physical coefficient factors through this operator

On the repeated-center subfamily the two fixed chords
\[
c_*,d_*
\]
contribute only a fixed scalar factor to the physical rank-one coefficient.

All moving dependence is on
\[
c_i,\ d_i'.
\]
The original row normalization is also fixed:
\[
\frac1{N_{g_*}N_{h_*}}.
\]

Therefore the repeated-two-center contribution is a bilinear form on the two chord spaces supported on \(\Gamma_{\Delta_*}\), and (10) applies without changing the row populations.

In particular the apparent multiplicity
\[
m_*
\]
does not appear as a fan-load operator norm. Once both centers are fixed, the moving part is an exact-translation graph of subpower degree.

Thus Branch B is **paid at the local operator level**. A supercritical obstruction cannot obtain its missing power merely by repeating the same second rooted chord across many carries.

## 6. What remains in the rooted alternative

The only unabsorbed rooted branch is therefore Branch A:
\[
\boxed{
\text{one fixed physical root }r_*
\text{ incident to many distinct genuine row colors }h.
}
\tag{11}
\]

This is qualitatively different from another carry-counting problem. The first-prime color itself now spreads at one physical anchor.

The correct successor is the A01 one-anchor row-color / prime-color machinery with the root \(r_*\) retained before absolute values. Another fixed-score fibre theorem is unnecessary.

## 7. Combined A05 successor tree

Starting from the A05 fixed-chord \(L\)-carry star:

1. checkpoint 10:
   - clean sunflower of size \(\gg L^{1/2}\), or
   - rooted witness fan of size \(\gg L^{1/2}\);
2. checkpoint 11 on the rooted fan:
   - \(\gg L^{1/4}\) distinct rooted row colors, or
   - a repeated second fixed chord, which is paid by the subpower exact-translation operator.

Hence every genuinely surviving rooted obstruction has
\[
\boxed{
\gg L^{1/4}
}
\tag{12}
\]
different first-prime row colors through one physical root.

At the A05 scale
\[
L\ge n^{\delta/2-o(1)},
\]
this means
\[
\boxed{
n^{\delta/8-o(1)}
}
\tag{13}
\]
rooted row colors.

**NEXT.** Analyze the many-row-color rooted branch with the exact A01 one-anchor coefficient and preserve the \(1/N_h\) normalization; in parallel, keep the checkpoint-10 clean sunflower as the cycle/six-chord branch.
