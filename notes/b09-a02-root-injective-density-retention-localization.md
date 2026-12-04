# Root-injective B09 density retention — square-mass localization closes the retained-edge gate

**Branch:** research/b09-a02-density-retention-localization-20261204  
**Status:** PROVED density-retention localization from the existing bank-equalized root-injective source, in the raw-count form needed by the private-necklace compatibility theorem. The same frozen masks already carry the legal original padded row weights from the bank theorem. The remaining B09 obstruction is downstream: the modular dimension-two/rank-one branch and the centered nonprincipal character ledger.

This note continues the native-prime supply, bank-equalized root-injective supply, and root-injective private-necklace compatibility checkpoints.

The compatibility theorem reduced same-carrier placement to one quantitative condition. On a hard scalar \(t\) with
\[
R_t\asymp U,
\]
one needs a native root-injective prime \(p\) for which the marked working graph retains
\[
e(G_{p,t})
\ge
n^{-\delta/32+o(1)}m_t,
\tag{1}
\]
where \(m_t\) is the unmasked eligible working-edge count.

The bank theorem was previously recorded only as a large aggregate marked corpus. The key observation is that its raw-count proof is already a **square-mass relative retention theorem** on the native \(p\mid t\) source. Once one dyadicizes *after* freezing the masks, (1) follows on almost all of that retained square mass.

No one-prime congruence is exactified.

---

## 1. Native attached scalar square mass

Use the scalar four-root count
\[
R_t
=
\#\{(U_0,U_1):
T_{\mathbf Z}(U_0)-T_{\mathbf Z}(U_1)=t\},
\]
after the already-paid fixed role, repeated-root, zero-level, and bounded singular deletions.

Then
\[
E_8(P,A)
=
\sum_t R_t^2
\tag{2}
\]
up to the same fixed/subpower bookkeeping used by the native-prime theorem.

Let \(\mathcal P\) be the first root-scale prime bank. The nonnegative subgroup projector gives, for every \(p\in\mathcal P\),
\[
\sum_{p\mid t}R_t^2
\ge
\frac{E_8}{p}.
\tag{3}
\]

Hence the native prime-attached square mass
\[
\boxed{
\mathfrak A
:=
\sum_{p\in\mathcal P}
\sum_{\substack{t\ne0\\p\mid t}}
R_t^2
}
\tag{4}
\]
satisfies
\[
\boxed{
\mathfrak A
\ge
E_8\,n^{-o(1)}.
}
\tag{5}
\]

Because \(t\) has polynomial height and \(p\asymp n\), every fixed nonzero \(t\) has only
\[
M^{o(1)}
\]
attached primes from the bank. Thus (4) contains no hidden polynomial copy factor.

---

## 2. What the bank-equalized raw proof actually retains

For each \(p\), let
\[
A_p\subseteq A
\]
be the globally signed-root/signed-score injective mask produced by the bank theorem.

Let
\[
R_{p,t}^{\rm inj}
\]
be the number of retained physical four-root records at exact level \(t\) whose roots all lie in \(A_p\), with the same honest role split and standard paid deletions, and with the native condition \(p\mid t\).

The bank-equalized theorem explicitly records a raw-count proof: average the exact eight-root tuples through the masks before the one-prime nonnegative subgroup projector.

An ordered pair of retained four-root records at the same \(t\) is exactly one such eight-root tuple. Therefore the raw conclusion of that proof is the relative square-mass statement
\[
\boxed{
\mathfrak B
:=
\sum_{p\in\mathcal P}
\sum_{\substack{t\ne0\\p\mid t}}
\left(R_{p,t}^{\rm inj}\right)^2
\ge
n^{-o(1)}\mathfrak A,
}
\tag{6}
\]
after removing the already-paid \(O(n^{5+o(1)})\) exceptional sectors.

Equation (6), rather than merely the weaker absolute statement
\[
\mathfrak B\ge n^{5+\delta-o(1)},
\]
is the form needed below. It follows from the same homogeneous mask/projector proof: the masks are inserted before the positive projector, and every loss in the bank construction is polylogarithmic/subpower.

The weighted version of the bank theorem is frozen simultaneously on the same physical supports. Its coefficient uses the original predeclared row pads
\[
H_g=\max(N_g,\lceil n^2/p\rceil),
\]
with no post hoc crossed-row population. On the typical bank
\[
n^{1-o(1)}
\le
H_g
\le
n^{1+o(1)},
\tag{7}
\]
so the raw and positive padded record masses differ only by the already-recorded homogeneous \(n^{o(1)}\) row factor after the common normalization is restored. No new row reweighting is introduced in this note.

---

## 3. Dyadicize by the original \(R_t\) only after the masks are frozen

Partition the nonzero exact levels into the usual original hard dyads
\[
\mathcal T_U
=
\{t:R_t\asymp U\}.
\tag{8}
\]

Define
\[
\mathfrak A_U
=
\sum_{p}
\sum_{\substack{t\in\mathcal T_U\\p\mid t}}
R_t^2,
\tag{9}
\]
and
\[
\mathfrak B_U
=
\sum_{p}
\sum_{\substack{t\in\mathcal T_U\\p\mid t}}
\left(R_{p,t}^{\rm inj}\right)^2.
\tag{10}
\]

There are only
\[
O(\log n)
=
n^{o(1)}
\]
dyads. From (6),
\[
\sum_U\mathfrak B_U
\ge
n^{-o(1)}
\sum_U\mathfrak A_U.
\]

Therefore at least one dyad with \(\mathfrak A_U>0\) satisfies
\[
\boxed{
\mathfrak B_U
\ge
n^{-o(1)}\mathfrak A_U.
}
\tag{11}
\]

This reverses the problematic proof order. One does **not** first choose an unmasked hard dyad and then ask whether the bank happened to preserve it. The root-injective source is frozen first, and an original \(R_t\)-dyad with relative marked square mass is selected afterwards.

All ambient quantities in the private-necklace theorem are still the original ones, because the dyad is defined by \(R_t\), not by a masked surrogate.

---

## 4. Low-retention cells carry only a quadratic fraction of the native square mass

Fix the dyad from (11) and let
\[
0<\eta\le1.
\]

Call a native cell \((p,t)\) **low-retention** if
\[
R_{p,t}^{\rm inj}
<
\eta R_t.
\tag{12}
\]

Its contribution to \(\mathfrak B_U\) is at most
\[
\eta^2R_t^2.
\]

Summing all low-retention cells,
\[
\begin{aligned}
\mathfrak B_U^{\rm low}
&\le
\eta^2
\sum_{p}
\sum_{\substack{t\in\mathcal T_U\\p\mid t}}
R_t^2\\
&=
\boxed{\eta^2\mathfrak A_U.}
\end{aligned}
\tag{13}
\]

Take
\[
\boxed{
\eta=n^{-\delta/32}.
}
\tag{14}
\]
Then
\[
\mathfrak B_U^{\rm low}
\le
n^{-\delta/16}\mathfrak A_U
=
o(\mathfrak B_U)
\tag{15}
\]
by (11).

Hence the complementary cells
\[
\mathcal G_U
=
\{(p,t):
t\in\mathcal T_U,\ p\mid t,\
R_{p,t}^{\rm inj}\ge\eta R_t\}
\tag{16}
\]
carry
\[
\boxed{
\sum_{(p,t)\in\mathcal G_U}
\left(R_{p,t}^{\rm inj}\right)^2
\ge
(1-o(1))\mathfrak B_U.
}
\tag{17}
\]

So the retained-edge threshold is not a rare-cell statement: almost all of the marked square mass on the selected dyad lies on cells with at least the required fixed-power record retention.

---

## 5. From retained records to the private-necklace working graph

For \(t\in\mathcal T_U\), the unmasked private-necklace preprocessing produces an eligible working graph with
\[
m_t\gg M^{-o(1)}U
\tag{18}
\]
and, from its physical realization,
\[
m_t\le M^{o(1)}R_t.
\tag{19}
\]

Apply the same fixed role/nonzero/witness eligibility refinements inside the marked corpus. All bad branches removed by the original preprocessing have their own paid target-scale upper; on a fixed-power excess their aggregate remains negligible after the bank mask. Restriction to \(A_p\) cannot increase any bad fibre.

A fixed eligible value edge has only
\[
M^{o(1)}
\]
chosen physical four-root realizations, by the same nonzero binary-cubic/fixed-score fibre bounds used in the private-necklace construction. Consequently
\[
\boxed{
e(G_{p,t})
\ge
M^{-o(1)}R_{p,t}^{\rm inj}
}
\tag{20}
\]
after the standard subpower thinning.

For every good cell in (16),
\[
e(G_{p,t})
\ge
M^{-o(1)}\eta R_t
\ge
M^{-o(1)}\eta m_t.
\tag{21}
\]

Using (14),
\[
\boxed{
e(G_{p,t})
\ge
n^{-\delta/32-o(1)}m_t.
}
\tag{22}
\]

This is exactly the hypothesis of the root-injective private-necklace compatibility theorem.

---

## 6. The same-carrier B09 prime-scale gate is therefore paid on the retained square mass

For every good cell \((p,t)\) carrying the mass in (17), rerun the existing private-necklace proof with:

- working graph \(G_{p,t}\);
- full original ambient \(\Gamma_t\);
- the same root-injective set \(A_p\);
- the original exact scalar \(t\);
- the original positive row/pad coefficient.

The compatibility theorem yields endpoint-private full-support long necklaces whose entire physical root set remains in \(A_p\).

All later deterministic A2 operations preserve that \(p\)-provenance:

- exact natural-coordinate labels;
- full-label blocks;
- canonical witness-chain choice;
- parallel-chain pairing;
- common-level bundles;
- genuine S4 ladder cells.

Therefore the corrected B09 principal graph on those ladders has
\[
\rho_p=1
\]
and hence generic two-reference codegree
\[
\boxed{
O_P(n).
}
\tag{23}
\]

The row-preserving weighted KST theorem may then be applied to the same physical transition coefficients without undoing the bank weights.

---

## 7. What this closes and what remains

The previous handoff listed the following open gate:

derive an \(n^{-\delta/32+o(1)}\) retained-edge localization from the bank-equalized globally root-injective source.

Equations (11)--(22) provide exactly that localization.

Thus the root-injective placement chain is now
\[
\boxed{
\text{native positive square source}
\to
\text{globally root-injective masks}
\to
\text{relative hard dyad}
\to
\text{high-retention }(p,t)\text{ cells}
\to
\text{private necklaces}
\to
\text{parallel B09 ladders}
}
\tag{24}
\]
with only subpower/fixed-small-power losses already allowed by the contradiction slack.

The B09 moving-denominator problem is therefore no longer blocked by:

- denominator freezing;
- row-weight replacement;
- fake masked holes;
- or prime-scale residue multiplicity on the generic marked carrier.

The live downstream issues are now:

1. insert the generic modular-principal deficit into the centered one-character Hilbert/\(TT^\ast\) ledger before positive collapse;
2. classify/pay the dimension-two **modular** rank-one B09 correspondence;
3. keep the original bank row weights throughout that final signed contraction.

No characteristic-zero correspondence is inferred from one prime.

**Main scalar theorem remains OPEN.**
