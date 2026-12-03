# Integrator — fixed graph-voltage carrier upgrades the genuine native forward Bessel to n^{-2}

**Status: PROVED conditional operator strengthening on an already-selected literal graph-voltage carrier. No new independent p^{-1} gain is claimed.**

Combine:

- C01's genuine native \((\gamma,\chi)\) forward Bessel;
- C04 checkpoint 47's legal signed placement of the **literal graph voltage**
  \[
  H_{\rm gr};
  \]
- C04 checkpoint 53's constant physical fibre for
  \[
  (D,w,H_{\rm gr}),
  \qquad
  w=(A_d-A_q)(B_d-B_q)\ne0.
  \]

The conclusion is:

> Once one genuine physical carrier
> \[
> H_{\rm gr}=H_*
> \]
> has already been selected from the original positive two-port word measure, the actual native A03 forward Bessel improves from
> \[
> n^{-1+o(1)}
> \]
> to
> \[
> \boxed{n^{-2+o(1)}}.
> \]

This is a real operator theorem, but the fixed-\(H_*\) hypothesis is essential. If \(H_*\) is introduced only by a fresh pigeonhole over \(p\) graph-voltage values, that \(p\asymp n^2\) selection cost cancels the apparent extra gain. Thus this theorem must not be counted as a second free first-prime saving.

## 1. Physical cell mass

Let
\[
b_d=\frac1{n^2N_{g(d)}}.
\]

Checkpoint 53 proves uniformly on the clean nonzero branch:
\[
\boxed{
\sup_{q,D,w\ne0,H_*}
\sum_{\substack{
d:\ C_d=D,\\
(A_d-A_q)(B_d-B_q)=w,\\
H_{\rm gr}(q,d)=H_*
}}
b_d
\le n^{-2+o(1)}.
}
\tag{1}
\]

The graph-voltage label in (1) is exactly the literal signed physical quantity whose two-port Fourier placement is certified by checkpoint 47. No chord-recut voltage is substituted.

## 2. Fixed-H native transform

Fix an already-selected value \(H_*\).

For arbitrary Hilbert vectors \(h_{q,d}\), define
\[
F_{q,H_*}(\gamma,\chi)
=
\sum_{\substack{d:\\H_{\rm gr}(q,d)=H_*}}
b_d\,
e_p\!\bigl(-\gamma(C_d-C_q)\bigr)
\chi\!\bigl((A_d-A_q)(B_d-B_q)\bigr)
h_{q,d},
\tag{2}
\]
restricted to the live nonzero native-product branch.

The additive score coordinate \(C_d\) is a genuine A01 vertex coordinate. The multiplicative argument is the actual A03 centered-residue product, up to the fixed unit \(-1\).

Hence normalized additive and multiplicative orthogonality give
\[
\frac1{p(p-1)}
\sum_{\gamma,\chi}
\|F_{q,H_*}(\gamma,\chi)\|^2
=
\sum_{D}\sum_{w\ne0}
\left\|
\sum_{\substack{
d:\ C_d=D,\\
W(q,d)=w,\\
H_{\rm gr}(q,d)=H_*
}}
b_dh_{q,d}
\right\|^2.
\tag{3}
\]

## 3. Cauchy inside each true physical cell

For one fixed \((q,D,w,H_*)\), Cauchy with measure \(b_d\) gives
\[
\left\|
\sum_{\rm cell}b_dh_{q,d}
\right\|^2
\le
\left(\sum_{\rm cell}b_d\right)
\left(\sum_{\rm cell}b_d\|h_{q,d}\|^2\right).
\tag{4}
\]

Use (1):
\[
\left\|
\sum_{\rm cell}b_dh_{q,d}
\right\|^2
\le
n^{-2+o(1)}
\sum_{\rm cell}b_d\|h_{q,d}\|^2.
\tag{5}
\]

The cells in \((D,w)\) partition the fixed-\(H_*\) target support. Summing (5) in (3),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\gamma,\chi}
\|F_{q,H_*}(\gamma,\chi)\|^2
\le
n^{-2+o(1)}
\sum_{\substack{d:\\H_{\rm gr}(q,d)=H_*}}
b_d\|h_{q,d}\|^2.
}
\tag{6}
\]

Finally multiply by the genuine source mass \(b_q\) and sum \(q\):
\[
\boxed{
\frac1{p(p-1)}
\sum_{\gamma,\chi}
\sum_q b_q
\|F_{q,H_*}(\gamma,\chi)\|^2
\le
n^{-2+o(1)}
\sum_{\substack{q,d:\\H_{\rm gr}(q,d)=H_*}}
b_qb_d\|h_{q,d}\|^2.
}
\tag{7}
\]

Equation (7) accepts arbitrary Hilbert-valued decorations containing exact lifts, row data, B09 phases and deterministic path/code labels.

## 4. Compatibility with the signed graph-voltage tensor

Checkpoint 47 places
\[
H_{\rm gr}
=
W_{\rm gr}(c,d)-W_{\rm gr}(c',d')
\]
in the actual signed two-port record tensor with frequencies
\[
(+\xi,\chi)\quad\text{and}\quad(-\xi,\chi)
\]
on the two reoriented legs.

Therefore restricting to an already-selected
\[
H_{\rm gr}=H_*
\]
is a legitimate physical projector:
\[
1_{H_{\rm gr}=H_*}
=
\frac1p\sum_\xi e_p(\xi(H_{\rm gr}-H_*)).
\tag{8}
\]

Equation (7) does not alter that orientation ledger and introduces no second multiplicative character.

## 5. Why this is not a free second p^{-1}

Suppose no graph-voltage value has yet been selected and one only knows total positive word mass
\[
\mathcal P=\sum_H\mathcal P_H.
\]

There are \(p\) possible residue values of \(H\). A bare pigeonhole guarantees only
\[
\max_H\mathcal P_H\ge \mathcal P/p.
\tag{9}
\]

Since
\[
p=n^{2+o(1)},
\]
the \(n^{-2}\) scale in (7) is exactly comparable to this selection cost.

Thus the invalid inference is
\[
\text{partition by }H
\quad+\quad
n^{-2}\text{ cell Bessel}
\quad\Longrightarrow\quad
\text{a new independent }p^{-1}\text{ gain}.
\]

The valid use is narrower:

- if an inverse/concentrated branch has **already forced** a heavy genuine \(H_*\)-carrier at acceptable cost, then (7) pays target replication at the full \(n^{-2}\) scale;
- otherwise (7) is only a conditional refinement and the \(H\)-partition cost must remain in the exponent ledger.

## 6. Updated concentrated-branch target

On a legally selected fixed-\(H_*\) carrier, target-side native replication is no longer the bottleneck.

The remaining question is the source-side coherent synthesis after (7). Any failure must now appear in the map that merges the \(q\)-indexed source fibres / original rows while the same physical \((\xi,\gamma,\chi)\) state is retained.

This isolates a genuine source-synthesis obstruction rather than another target fibre problem.
