# C03 checkpoint 48 — Hilbert-valued cross-code port amplification preserves the physical Mellin character

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED signed/character-retained amplification theorem. Scalar eighth remains OPEN only at the pre-positive Mellin lower-bound localization needed to trigger the theorem.

Checkpoint 47 proves that one cannot start from the already-collapsed positive common-boundary mass and then recover the one-character Hilbert--Schmidt norm without paying the quotient-phase participation ratio.

The correct proof order is to retain the physical Mellin character before Cartesian amplification.

This checkpoint proves that the entire **row \(\to\) Cartesian wedge \(\to\) cross-code port split \(\to\) common-boundary HS** amplification can be run directly in the character Hilbert space.

No positivity is needed in the Cauchy steps. The only positive input used is the existing bounded fibre of one exact C02 code, which pays the same-code diagonal.

## 1. Fixed physical cell and character-valued edge coefficients

Fix one good first prime \(p\) and one exact nonzero level \(t\).

For each original score row \(g\), let
\[
\mathcal R_g(t)
\]
be the retained endpoint-clean records, with
\[
C_g(t)=|\mathcal R_g(t)|
\le D N_g,
\qquad
D=M^{o(1)},
\tag{1}
\]
and
\[
\sum_gN_g=n^2.
\tag{2}
\]

For an ordered endpoint-disjoint atom
\[
(r,s),
\qquad
r\in\mathcal R_g(t),
\quad
s\in\mathcal R_h(t),
\]
write
\[
\varphi_\chi(r,s)
\]
for the actual one-character B09/A03 unit multiplier. It may include any additional unit physical coefficient independent of \(\chi\); only
\[
|\varphi_\chi(r,s)|=1
\]
is used below.

Define the reciprocal-row neighbour coefficient
\[
z_{r,s}(\chi)
=
\frac{\varphi_\chi(r,s)}{N_h}.
\tag{3}
\]

For one center record,
\[
F_r(\chi)
=
\sum_{\substack{s\cap r=\varnothing\\ g(s)\ne g(r)}}
z_{r,s}(\chi).
\tag{4}
\]

The signed character-retained fixed-level row form is
\[
\boxed{
Q_\chi
=
\sum_g
\frac1{N_g}
\sum_{r\in\mathcal R_g(t)}
F_r(\chi).
}
\tag{5}
\]

Put
\[
\boxed{
\mathcal E_\chi
=
\frac1{p-1}
\sum_\chi |Q_\chi|^2.
}
\tag{6}
\]

This is the pre-positive Mellin energy which must be supplied by the scalar lower-bound chain.

## 2. Complex row Cauchy gives the same Cartesian amplification

For one row \(g\), put
\[
d_g(\chi)
=
\frac1{N_g}
\sum_{r\in\mathcal R_g(t)}
F_r(\chi).
\tag{7}
\]

Then
\[
Q_\chi=\sum_gd_g(\chi).
\]

Weighted Cauchy in \(g\) gives
\[
|Q_\chi|^2
\le
\left(\sum_gN_g\right)
\left(
\sum_g\frac{|d_g(\chi)|^2}{N_g}
\right).
\tag{8}
\]

For fixed \(g\), ordinary complex Cauchy in the \(C_g(t)\) physical records gives
\[
|d_g(\chi)|^2
\le
\frac{C_g(t)}{N_g^2}
\sum_{r\in\mathcal R_g(t)}
|F_r(\chi)|^2
\le
\frac{D}{N_g}
\sum_r|F_r(\chi)|^2.
\tag{9}
\]

Combining (2), (8), (9),
\[
\boxed{
|Q_\chi|^2
\le
D n^2\,
\mathcal P_\chi,
}
\tag{10}
\]
where
\[
\boxed{
\mathcal P_\chi
=
\sum_g
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
|F_r(\chi)|^2.
}
\tag{11}
\]

Average in the **same physical character**:
\[
\boxed{
\frac1{p-1}\sum_\chi\mathcal P_\chi
\ge
\frac{\mathcal E_\chi}{Dn^2}.
}
\tag{12}
\]

This is the exact signed analogue of C04 checkpoint 12's positive Cartesian lower bound.

No phase sector, triangle inequality, or principal-character extraction is used.

## 3. Resolve by the exact C02 code inside the character Hilbert space

Use C04 checkpoint 12's exact code
\[
\lambda(r,s)
=
(J,\Delta\Sigma,\Delta\Tau),
\tag{13}
\]
for which
\[
\boxed{
r,t,\lambda\text{ fixed}
\Longrightarrow
\#\{s:\lambda(r,s)=\lambda\}
\le K,
\qquad K=M^{o(1)}.
}
\tag{14}
\]

Define
\[
F_{r,\lambda}(\chi)
=
\sum_{\substack{s:\lambda(r,s)=\lambda}}
z_{r,s}(\chi).
\tag{15}
\]

Then
\[
F_r=\sum_\lambda F_{r,\lambda}.
\]

Let the positive neighbour load be
\[
L(r)
=
\sum_s\frac1{N_{g(s)}}.
\tag{16}
\]

For one code cell,
\[
|F_{r,\lambda}(\chi)|
\le
L_\lambda(r)
:=
\sum_{\lambda(r,s)=\lambda}
\frac1{N_{g(s)}}
\le K.
\tag{17}
\]

Hence
\[
|F_{r,\lambda}(\chi)|^2
\le
K\,L_\lambda(r).
\]

Summing \(\lambda,r,g\),
\[
\boxed{
\mathcal D_\chi
:=
\sum_g\frac1{N_g^2}
\sum_r\sum_\lambda
|F_{r,\lambda}(\chi)|^2
\le
K S,
}
\tag{18}
\]
uniformly in \(\chi\), where
\[
S
=
\sum_{g\ne h}
\frac{A_{g,h}}{N_gN_h}
\tag{19}
\]
is the positive endpoint-disjoint fixed-level mass.

Therefore the averaged signed cross-code energy
\[
\mathcal C
:=
\frac1{p-1}\sum_\chi
\left(
\mathcal P_\chi-\mathcal D_\chi
\right)
\]
satisfies
\[
\boxed{
\mathcal C
\ge
\frac{\mathcal E_\chi}{Dn^2}
-
KS.
}
\tag{20}
\]

The expression in parentheses is real, although not necessarily positive for each individual character.

## 4. Randomly split **code classes**, not individual neighbours

For each center record \(r\), independently choose signs
\[
\varepsilon_{r,\lambda}\in\{\pm1\}
\]
for the exact code classes.

Put
\[
G_r(\chi)
=
\sum_\lambda
\varepsilon_{r,\lambda}
F_{r,\lambda}(\chi),
\tag{21}
\]
and define the two port sums
\[
A_r(\chi)
=
\frac{F_r(\chi)+G_r(\chi)}2,
\qquad
B_r(\chi)
=
\frac{F_r(\chi)-G_r(\chi)}2.
\tag{22}
\]

Thus every entire code class is assigned to exactly one port. Consequently every pair crossing the two ports automatically has
\[
\lambda(r,s)\ne\lambda(r,u),
\]
which is exactly the C02/C04 cross-code condition.

For every \(r,\chi\),
\[
\Re\bigl(A_r(\chi)\overline{B_r(\chi)}\bigr)
=
\frac{
|F_r(\chi)|^2-|G_r(\chi)|^2
}{4}.
\tag{23}
\]

Random-sign orthogonality gives
\[
\mathbf E_\varepsilon |G_r(\chi)|^2
=
\sum_\lambda|F_{r,\lambda}(\chi)|^2.
\tag{24}
\]

Therefore
\[
\mathbf E_\varepsilon
\frac1{p-1}\sum_\chi
\sum_g\frac1{N_g^2}
\sum_r
\Re\bigl(A_r(\chi)\overline{B_r(\chi)}\bigr)
=
\frac{\mathcal C}{4}.
\tag{25}
\]

Hence there exists one deterministic code-class port assignment, independent of \(\chi\), such that
\[
\boxed{
\Re
\left[
\frac1{p-1}\sum_\chi T_\chi
\right]
\ge
\frac14
\left(
\frac{\mathcal E_\chi}{Dn^2}
-
KS
\right),
}
\tag{26}
\]
where
\[
T_\chi
=
\sum_g\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
A_r(\chi)\overline{B_r(\chi)}.
\tag{27}
\]

This is the signed replacement for C02 checkpoint 23's positive \(1/2\)-mass port split.

## 5. Resolve the two ports by their genuine graph boundaries

Use the same deterministic physical B04 port maps as C02 checkpoint 23.

Write
\[
A_r(\chi)
=
\sum_{a\in A}A_r(\chi;a),
\qquad
B_r(\chi)
=
\sum_{b\in A}B_r(\chi;b),
\tag{28}
\]
where \(a,b\) are the physical left/right graph boundary roots.

Define the character-retained common-boundary matrix
\[
\boxed{
M_\chi(a,b)
=
\sum_g\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
A_r(\chi;a)
\overline{B_r(\chi;b)}.
}
\tag{29}
\]

Then exactly
\[
T_\chi=\sum_{a,b}M_\chi(a,b).
\tag{30}
\]

There are at most \(n^2\) ordered boundary pairs, so for each character
\[
|T_\chi|^2
\le
n^2\|M_\chi\|_{HS}^2.
\tag{31}
\]

Average (31) and use Jensen:
\[
\begin{aligned}
\frac1{p-1}\sum_\chi\|M_\chi\|_{HS}^2
&\ge
\frac1{n^2}
\frac1{p-1}\sum_\chi|T_\chi|^2\\
&\ge
\frac1{n^2}
\left|
\frac1{p-1}\sum_\chi T_\chi
\right|^2.
\end{aligned}
\tag{32}
\]

Combining with (26),
\[
\boxed{
\frac1{p-1}\sum_\chi\|M_\chi\|_{HS}^2
\ge
\frac1{16n^2}
\left(
\frac{\mathcal E_\chi}{Dn^2}
-
KS
\right)_+^2.
}
\tag{33}
\]

This is the desired character-preserving two-port lower amplification.

## 6. Compatibility with C04 checkpoint 34

The matrix (29) is a support restriction of the genuine character-retained two-port operator from C04 checkpoint 34:

- the full center record is retained;
- the exact original level \(t\) is retained;
- the same physical B09 quotient character is used;
- the C02 code classes are assigned to distinct physical ports;
- all original reciprocal row factors are exact;
- deleting neighbours/code classes only thins the checkpoint-33 fourth-edge closing fibre.

Therefore checkpoint 34's upper theorem applies to (29) without any new color or realignment loss.

The previous checkpoint-47 participation obstruction is avoided because no positive quotient-phase collapse occurs before (33).

## 7. Exact threshold for usefulness

Equation (33) is nontrivial precisely when
\[
\boxed{
\mathcal E_\chi
>
DK\,n^2 S.
}
\tag{34}
\]

Thus the remaining scalar question has become quantitative and falsifiable:

> does a fixed-power scalar failure force, on one genuine fixed \((p,t)\) cell, pre-positive one-character Mellin energy
> \[
> \mathcal E_\chi
> \gg
> M^{o(1)}n^2S?
> \]

If yes, (33) and C04 checkpoint 34 can be combined immediately.

If not, the scalar failure is concentrated in the uniform/principal Mellin baseline or in a character-light phase distribution; that branch must be bounded directly rather than passed through positive common-boundary amplification.

## 8. Relation to C03 checkpoint 22

Checkpoint 22 proves that centered residue energy is exactly
\[
\frac1{p-1}
\sum_{\chi\ne\chi_0}
|\widehat\mu(\chi)|^2
\]
after subtracting the uniform residue baseline.

Equation (33) supplies the missing downstream theorem for such an \(L^2_\chi\) lower bound.

Therefore the next C03 task is no longer an operator construction. It is:

1. identify the exact hard-level centered-residue measure \(\mu_{p,t}\);
2. separate its uniform principal baseline;
3. show that any scalar power failure either:
   - is already target-safe on the uniform baseline, or
   - yields (34) on the nonprincipal character energy.

That is now the only missing lower-bound localization.

## 9. Verdict

**PROVED:** the row-normalized Cartesian/common-boundary amplification is valid directly in the one-character Hilbert space.

**PROVED:** exact C02 code fibres pay the signed same-code diagonal.

**PROVED:** one deterministic code-class port split preserves a constant fraction of the averaged signed cross-code energy.

**PROVED:** the resulting common-boundary operator obeys the lower bound (33).

**ONLY LIVE C03 INTERFACE:** scalar failure \(\to\) sufficiently large pre-positive centered-residue Mellin energy after the uniform principal baseline is removed.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
