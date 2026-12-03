# B09/A02 symmetric weighted four-word — CP33 improves \(J_t^2A_t^3\) to \(J_t^3A_t^2\), and this is sharp from three-edge completion alone

> **Frontier note (2026-12-04): independent rederivation/audit only.**  
> This checkpoint is equivalent in exponent and mechanism to main-line C04 checkpoint 37, `notes/c04-symmetric-completion-weighted-loomis-whitney.md`. It is retained on this branch as an independent normalization/weight audit, **not** as a new main-line advance.

**Status: PROVED weighted one-character trace upgrade + sharp abstract no-go. Scalar eighth remains OPEN.**

This checkpoint takes the exact scalar typing from C04 checkpoint 36 and uses
the cyclic/reversal symmetry of the genuine one-character CP33 closing theorem
in all four edge positions.

The old typed upper bound was
\[
\mathbb E_\chi \|M_\chi\|_{HS}^2
\ll M^{o(1)}J_t^2A_t^3,
\]
where
\[
A_t=\sum_q m_q,\qquad
J_t=\sum_q m_q^2,\qquad
m_q=\frac1{N_{g(q)}}.
\]

The \(A_t^3\) came from fixing three edges, closing the fourth, and then
discarding the missing outer-record weight by the crude bound
\[
\max_q m_q\le1.
\]

After dyadic localization in the **original row population** and geometric
averaging of the four legitimate closing positions, one gets instead
\[
\boxed{
\mathbb E_\chi \|M_\chi\|_{HS}^2
\ll
M^{o(1)}J_t^3A_t^2.
}
\]

No denominator is frozen, no variable is replaced, and every \(m_q=1/N_g\)
is the original row weight.

Moreover a Latin-cube/parity model saturates the \(A^2J\) outer-record factor.
Thus no further power can follow from “bounded three-edge completion in all
four positions” alone. Any next improvement must use additional pair/center
geometry, not another symmetrization of CP33.

## 1. Exact physical four-word weight

Work on one fixed exact nonzero level \(t\).

For every physical record \(q\), put
\[
m_q=\frac1{N_{g(q)}}.
\]
Then
\[
A:=A_t=\sum_q m_q,
\qquad
J:=J_t=\sum_q m_q^2.
\]

A genuine two-port common-boundary four-word has center records
\[
r,\bar r
\]
and four outer records
\[
s_1,s_2,s_3,s_4.
\]
Its exact unnormalized reciprocal-row weight is
\[
\boxed{
m_r^2m_{\bar r}^2
\prod_{i=1}^4m_{s_i}.
}
\tag{1}
\]

All exact B09/A02/B03 labels and the common graph boundary remain part of the
decorated physical edge identity.

After averaging the one actual Mellin character, only words satisfying the
literal B09 quotient holonomy survive.

## 2. CP33 closes any one of the four decorated edges

CP33 proves that after fixing three decorated crossed transitions of a
genuine common-boundary word and prescribing the physical one-character
holonomy, there are only
\[
K=M^{o(1)}
\]
possibilities for the fourth decorated transition.

The same theorem is valid after cyclic permutation or reversal of the
physical word. Therefore each of the four outer-edge positions may be used
as the closing position, with the same \(M^{o(1)}\) loss.

This is the only symmetry used below.

## 3. Dyadic localization of the original record weights

Partition the active exact-\(t\) records by dyadic row population:
\[
\mathcal Q_\ell
=
\{q:2^\ell\le N_{g(q)}<2^{\ell+1}\}.
\]
There are
\[
L=O(\log n)
\]
nonempty blocks.

For one block define
\[
A_\ell=\sum_{q\in\mathcal Q_\ell}m_q,
\qquad
J_\ell=\sum_{q\in\mathcal Q_\ell}m_q^2,
\qquad
\rho_\ell=\max_{q\in\mathcal Q_\ell}m_q.
\]

Inside one block all \(m_q\)'s differ by at most a factor \(2\), so
\[
J_\ell
\ge
\frac{\rho_\ell}{2}A_\ell.
\]
Hence
\[
\boxed{
\rho_\ell
\le
2\frac{J_\ell}{A_\ell}
}
\tag{2}
\]
whenever \(A_\ell>0\).

Also
\[
\sum_\ell A_\ell=A,
\qquad
\sum_\ell J_\ell=J.
\tag{3}
\]

No new row weight has been introduced; this is only a deterministic
partition of the original \(1/N_g\).

## 4. One dyadic six-role cell

Fix dyadic blocks

- \(\alpha,\bar\alpha\) for the two center records;
- \(\ell_1,\ell_2,\ell_3,\ell_4\) for the four outer records.

Let
\[
T_{\alpha,\bar\alpha;\ell_1,\ldots,\ell_4}
\]
be the total positive weight (1) of the surviving physical one-character
four-words in this block cell.

Close the fourth outer edge. Summing the first three free outer records and
the two centers gives
\[
T_{\alpha,\bar\alpha;\ell_1,\ldots,\ell_4}
\le
K\,
J_\alpha J_{\bar\alpha}\,
A_{\ell_1}A_{\ell_2}A_{\ell_3}\,
\rho_{\ell_4}.
\tag{4}
\]

By cyclic/reversal symmetry, for every \(i\in\{1,2,3,4\}\),
\[
\boxed{
T_{\alpha,\bar\alpha;\ell_1,\ldots,\ell_4}
\le
K\,
J_\alpha J_{\bar\alpha}\,
\left(\prod_{j\ne i}A_{\ell_j}\right)
\rho_{\ell_i}.
}
\tag{5}
\]

Insert (2):
\[
T_{\alpha,\bar\alpha;\ell_1,\ldots,\ell_4}
\le
2K\,
J_\alpha J_{\bar\alpha}\,
\left(\prod_{j\ne i}A_{\ell_j}\right)
\frac{J_{\ell_i}}{A_{\ell_i}}.
\tag{6}
\]

## 5. Geometric mean over the four legitimate closing positions

The same nonnegative quantity \(T\) is bounded by all four right sides of
(6). Therefore it is bounded by their geometric mean:
\[
\boxed{
T_{\alpha,\bar\alpha;\ell_1,\ldots,\ell_4}
\le
2K\,
J_\alpha J_{\bar\alpha}
\prod_{i=1}^4
\left(
A_{\ell_i}^{1/2}J_{\ell_i}^{1/4}
\right).
}
\tag{7}
\]

This is the exact weighted gain that is invisible if the fourth-record mass
is immediately replaced by \(1\).

## 6. Sum the dyadic blocks

Summing the two center blocks in (7) gives
\[
\left(\sum_\alpha J_\alpha\right)^2=J^2.
\]

For one outer role, Hölder gives
\[
\begin{aligned}
\sum_\ell A_\ell^{1/2}J_\ell^{1/4}
&\le
\left(\sum_\ell A_\ell\right)^{1/2}
\left(\sum_\ell J_\ell\right)^{1/4}
L^{1/4}\\
&=
A^{1/2}J^{1/4}L^{1/4}.
\end{aligned}
\tag{8}
\]

There are four outer roles, hence
\[
\left(
\sum_\ell A_\ell^{1/2}J_\ell^{1/4}
\right)^4
\le
L\,A^2J.
\tag{9}
\]

Combining (7)--(9),
\[
\boxed{
\mathbb E_\chi\|M_\chi\|_{HS}^2
\ll
M^{o(1)}J^3A^2.
}
\tag{10}
\]
The logarithm \(L=O(\log n)\) is absorbed into \(M^{o(1)}\).

Restoring the scalar normalization of C04 checkpoint 36 gives
\[
\boxed{
\mathbb E_\chi\|M_{\chi,\mathrm{sc}}\|_{HS}^2
\ll
M^{o(1)}
n^{-16}J_t^3A_t^2.
}
\tag{11}
\]

## 7. Improved signed scalar inequality

C04 checkpoint 35 gives, in the same unnormalized reciprocal-row convention,
\[
\mathbb E_\chi\|M_\chi\|_{HS}^2
\gg
\frac{\Gamma_+^2}{n^2},
\]
where
\[
\Gamma
=
\frac{\mathbb E_\chi|\mathcal S_\chi|^2}{D_0n^2}
-
K_0D_t
\]
and \(D_0,K_0=M^{o(1)}\).

Combine with (10):
\[
\boxed{
\Gamma_+^2
\ll
M^{o(1)}
n^2J_t^3A_t^2.
}
\tag{12}
\]

Equivalently,
\[
\boxed{
\mathbb E_\chi|\mathcal S_\chi|^2
\ll
M^{o(1)}n^2
\left(
D_t
+
nJ_t^{3/2}A_t
\right).
}
\tag{13}
\]

This strictly improves checkpoint 36's second term
\[
nJ_tA_t^{3/2}
\]
by the factor
\[
\boxed{
\left(\frac{J_t}{A_t}\right)^{1/2}.
}
\tag{14}
\]

Since
\[
\frac{J_t}{A_t}
=
\frac{\sum_qm_q^2}{\sum_qm_q}
\]
is the record-mass-weighted mean reciprocal row population, (14) is a true
original-row gain, not an auxiliary graph degree.

## 8. Sharpness of the three-edge-completion mechanism

The replacement
\[
A^3\longrightarrow A^2J
\]
in the outer four-record factor is optimal if the only information used is
bounded completion of the fourth edge from the other three.

Take a finite abelian group \(G\) of size \(N\). Let every outer record have
the same weight
\[
m=\rho>0
\]
and impose the four-variable relation
\[
x_1+x_2+x_3+x_4=0.
\tag{15}
\]

Any three variables determine the fourth uniquely, so the closing
multiplicity is exactly \(1\) in **every** position.

There are \(N^3\) valid quadruples, of total outer weight
\[
N^3\rho^4.
\]
But
\[
A=N\rho,
\qquad
J=N\rho^2,
\]
so
\[
\boxed{
N^3\rho^4=A^2J.
}
\tag{16}
\]

Thus no abstract argument using only

- four-position three-edge completion;
- positivity of the weights;
- and the one-record masses \(m_q\)

can improve \(A^2J\) by a polynomial factor.

Any further gain must use an additional genuine feature of the physical
two-port relation: a pair-codegree theorem, center-state rank, exact-carry
interaction, shared-root-lightness, or another independent physical
selector.

## 9. Updated frontier

The moving-denominator and one-character scalar pipeline is now typed as

\[
\text{true scalar source}
\to
\text{character-preserving lower amplification}
\to
\text{literal B09 one-character two-port trace}
\to
\boxed{M^{o(1)}J_t^3A_t^2}.
\]

No additive projector normalization is being counted as a saving.

The next live quantity is no longer checkpoint 36's
\[
J_tA_t^{3/2},
\]
but
\[
\boxed{
J_t^{3/2}A_t.
}
\tag{17}
\]

To improve (17), one must leave the CP33 three-edge-completion framework and
use extra physical geometry.
