# C03 checkpoint 102 — fixed-power native variance forces a polynomial heavy pair-score residue

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED global scalar inverse from the fixed-score direct-sum theorem. Scalar eighth remains OPEN only on a heavy modular binary-cubic pair-score residue.

Let
\[
d_C
=
\#\{U=(u,v)\in A^2:
T(U)=P(u)+P(v)\equiv C\pmod p\}.
\]

Checkpoint 101 proves that the fixed-shift middle operator is a legal direct
sum over the source score residue \(C\).

This immediately gives a global scalar consequence.

Assume, for one assigned critical prime \(p=n^{2+o(1)}\),
\[
\boxed{
\max_C d_C\le n^\eta.
}
\tag{1}
\]

Then the entire centered native nonprincipal variance satisfies
\[
\boxed{
\mathcal Q_{\rm np}
\le
n^{-2+4\eta+o(1)}.
}
\tag{2}
\]

Therefore, if for some fixed \(\delta>0\)
\[
\boxed{
\mathcal Q_{\rm np}
\ge
n^{-2+\delta-o(1)},
}
\tag{3}
\]
then necessarily
\[
\boxed{
\max_C d_C
\ge
n^{\delta/4-o(1)}.
}
\tag{4}
\]

Thus a fixed-power scalar failure cannot live on a pair-score-flat prime.
It forces one genuinely polynomial modular binary-cubic score fibre.

No B09 cancellation, potential-line Weil estimate, or row-pair coherence
theorem is used in this inverse. It is a pure consequence of the true
atom/row normalization, the fixed-\(\tau\) score-fibre direct sum, and the
physical pair-score population bound.

## 1. Weighted score-fibre mass

Let \(b_q\) be the true positive majorant of one physical record coefficient:
\[
\boxed{
b_q=\frac1{n^2N_{g(q)}}\le n^{-2}.
}
\tag{5}
\]

For one score residue \(C\), define
\[
\mu_C
=
\sum_{q:C_+(q)=C}b_q.
\]

Every such record uses two same-sign binary pairs whose scores are both
congruent to \(C\). Ignoring four-distinctness and all other cleanups,
\[
\#\{q:C_+(q)=C\}
\le d_C^2.
\]

Therefore
\[
\boxed{
\mu_C
\le
n^{-2}d_C^2.
}
\tag{6}
\]

Under (1),
\[
\boxed{
\mu_C
\le
n^{-2+2\eta}.
}
\tag{7}
\]

## 2. One fixed \((\chi,\tau)\) amplitude

Let \(a_q\) be the actual complex physical record coefficient with
\[
|a_q|\le b_q.
\]

For one multiplicative character \(\chi\) and one native score shift
\(\tau\), write the signed matched amplitude as
\[
S_{\chi,\tau}
=
\sum_{\substack{q,d\\
C(d)-C(q)=\tau}}
a_q\overline{a_d}\,
\chi(W_\square(q,d))
\,\kappa(q,d),
\tag{8}
\]
where
\[
|\kappa(q,d)|\le1
\]
contains any already-retained crossed B09/carry/unit modulation.

Put
\[
x_q=
\begin{cases}
a_q/\sqrt{b_q},&b_q>0,\\
0,&b_q=0.
\end{cases}
\]
Then
\[
\|x\|_2^2
\le
\sum_qb_q
\le1.
\tag{9}
\]

Define the weighted middle matrix
\[
M_{\chi,\tau}(q,d)
=
1_{C(d)-C(q)=\tau}
\sqrt{b_qb_d}\,
\chi(W_\square(q,d))
\kappa(q,d).
\tag{10}
\]

Then
\[
S_{\chi,\tau}
=
\langle x,M_{\chi,\tau}x\rangle.
\tag{11}
\]

## 3. Fixed score shift is block diagonal in \(C\)

By checkpoint 101,
\[
M_{\chi,\tau}
=
\bigoplus_C
M_{\chi,\tau;C},
\]
with
\[
M_{\chi,\tau;C}:
\mathcal H_C
\to
\mathcal H_{C+\tau}.
\]

For one block,
\[
\|M_{\chi,\tau;C}\|_{S_2}^2
\le
\sum_{\substack{q:C(q)=C\\d:C(d)=C+\tau}}
b_qb_d
=
\mu_C\mu_{C+\tau}.
\tag{12}
\]

Hence
\[
\|M_{\chi,\tau;C}\|_{\rm op}
\le
\sqrt{\mu_C\mu_{C+\tau}}.
\tag{13}
\]

Taking the direct-sum maximum,
\[
\boxed{
\|M_{\chi,\tau}\|_{\rm op}
\le
\max_C
\sqrt{\mu_C\mu_{C+\tau}}.
}
\tag{14}
\]

Using (7),
\[
\boxed{
\|M_{\chi,\tau}\|_{\rm op}
\le
n^{-2+2\eta}.
}
\tag{15}
\]

Therefore by (9)--(11),
\[
\boxed{
|S_{\chi,\tau}|
\le
n^{-2+2\eta}.
}
\tag{16}
\]

This estimate is uniform in \(\chi\) and \(\tau\), and remains valid after
arbitrary unit-modulus B09 modulation.

## 4. Sum the real scalar spectral family

The exact nonprincipal native variance has the form
\[
\mathcal Q_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1}
\sum_{\tau\in\mathbf F_p}
|S_{\chi,\tau}|^2
\]
up to the already-separated principal/product-zero conventions.

Using (16),
\[
\begin{aligned}
\mathcal Q_{\rm np}
&\le
\frac{p-2}{p-1}
\cdot p
\cdot
n^{-4+4\eta}
\\
&\le
p\,n^{-4+4\eta}.
\end{aligned}
\]

At the critical assigned-prime scale
\[
p=n^{2+o(1)},
\]
this is
\[
\boxed{
\mathcal Q_{\rm np}
\le
n^{-2+4\eta+o(1)}.
}
\tag{17}
\]

This proves (2).

## 5. Contrapositive

Suppose (3) holds:
\[
\mathcal Q_{\rm np}
\ge
n^{-2+\delta-o(1)}.
\]

If
\[
\max_Cd_C
\le
n^{\delta/4-\varepsilon}
\]
for one fixed \(\varepsilon>0\), apply (17) with
\[
\eta=\delta/4-\varepsilon.
\]

Then
\[
\mathcal Q_{\rm np}
\le
n^{-2+\delta-4\varepsilon+o(1)},
\]
contradicting (3).

Thus
\[
\boxed{
\max_Cd_C
\ge
n^{\delta/4-o(1)}.
}
\]

## 6. Why this is stronger than a typical-prime statement

Checkpoint 83 controls
\[
V_p=\sum_Cd_C^2
\]
on average over primes.

A heavy individual fibre
\[
d_C=n^\varepsilon
\]
with small \(\varepsilon\) need not make \(V_p\) larger than its natural
baseline \(n^{2+o(1)}\).

Checkpoint 102 therefore detects a finer obstruction than “nontypical
prime”: scalar failure forces one polynomially heavy score residue even if
the total pair-score second moment remains at typical scale.

## 7. Exact successor

Fix a residue
\[
C_*
\]
with
\[
d_{C_*}\ge n^\varepsilon.
\]

The physical pair family
\[
\mathcal U_{C_*}
=
\{(u,v)\in A^2:
P(u)+P(v)\equiv C_*\pmod p\}
\]
lies on the modular cubic two-sum curve.

The next useful theorem should prove one of:

1. \(\mathcal U_{C_*}\) has bounded root degree / matching cover unless it
   lies in an explicit reflection or low-height component;
2. a polynomial heavy residue forces many exact integer score values in one
   arithmetic progression/divisor family which the native product already
   disperses;
3. a heavy residue admits a second-prime/CRT refinement with subpower cells.

No further potential-line zero-mode analysis is needed before this heavy
score residue is classified.

No global STATUS.md or HANDOFF.md edit is made.
