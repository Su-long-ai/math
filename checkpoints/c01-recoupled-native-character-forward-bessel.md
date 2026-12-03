# C01 checkpoint — recoupled native-character forward Bessel from the vertex pair \((C,s_1)\)

**Status: PROVED correctly typed one-character forward Bessel theorem for the native A01 product character. Scalar eighth remains OPEN at the second/coherent cross-source aggregation.**

The false shortcut
\[
W_\square
\stackrel{\rm false}{=}
\text{vertex gauges}\times\lambda_+\lambda_-
\]
is not needed.

Fix one source record \(q\). On the live nonzero lane
\[
r_1(q)-s_1(d)\ne0,
\]
define the genuine recoupled edge label
\[
\boxed{
\Lambda_q(d)
=
\frac{W_\square(q,d)}
{r_1(q)-s_1(d)}.
}
\tag{1}
\]
Then tautologically
\[
\boxed{
\chi(W_\square(q,d))
=
\chi(r_1(q)-s_1(d))\,
\chi(\Lambda_q(d)).
}
\tag{2}
\]

Now retain the target-attached pair
\[
\boxed{
(C_d,s_1(d))
}
\tag{3}
\]
as an orthogonal Hilbert coordinate.

Inside one fixed \(s_1=\sigma\) block, the first factor in (2) is a common unit scalar. The same single physical nonprincipal character may therefore be averaged on \(\Lambda_q(d)\).

The key new physical input is:

\[
\boxed{
\sup_{D,\sigma}
\sum_{d:\ C_d=D,\ s_1(d)=\sigma}
b_d
\ll
n^{-1+o(1)},
}
\tag{4}
\]
for the genuine conditional vertex masses
\[
b_d=\frac1{n^2N_{h(d)}}.
\]

Consequently, for arbitrary support and arbitrary Hilbert coefficients,
\[
\boxed{
\mathbb E_{\chi\ne1}
\|F_q(\chi)\|^2
\ll
n^{-1+o(1)}
\sum_d b_d\|h_{q,d}\|^2,
}
\tag{5}
\]
where
\[
F_q(\chi)
=
\sum_d
b_d\,
\chi(W_\square(q,d))\,
h_{q,d},
\qquad
h_{q,d}\in\mathcal H_{C_d,s_1(d)}.
\tag{6}
\]

This uses exactly the native character already present in the centered variance. No B09 phase identity, second character, or edge-label direct sum is introduced.

---

## 1. Fixed \((C_d,s_1)\) has only \(O(n)\) physical records

Write the target record as
\[
d=((u,v),(u',v'))
\]
with both original chords in one nonzero row
\[
h=P(u)-P(v)=P(u')-P(v').
\]
Put
\[
k_1=u'-v',
\qquad
s_1(d)=\frac{h}{k_1^2}.
\]

Fix
\[
C_d=D,
\qquad
s_1(d)=\sigma.
\]

On the live chart \(k_1\ne0\), the normalized-row equation is
\[
P(u')-P(v')
=
\sigma(u'-v')^2.
\tag{7}
\]
Dividing by \(u'-v'\),
\[
\boxed{
Q(u',v')
=
\sigma(u'-v'),
}
\tag{8}
\]
where \(Q\) is the cubic divided difference.

For a fixed physical \(u'\), equation (8) is a genuine quadratic in \(v'\). Hence there are at most two residue values of \(v'\).

Thus the second target chord has at most
\[
2n
\]
physical residue realizations on an \(n\)-root core.

Once \((u',v')\) is fixed, its row score
\[
h=P(u')-P(v')
\]
is fixed.

The native record score
\[
C_d=P(u)+P(v')
\]
then fixes
\[
P(u)=D-P(v').
\tag{9}
\]
On the retained first-prime score-injective root core, (9) determines at most one physical \(u\).

Finally the same-row condition fixes
\[
P(v)=P(u)-h,
\tag{10}
\]
hence at most one physical \(v\).

Therefore
\[
\boxed{
\#\{d:\ C_d=D,\ s_1(d)=\sigma\}
\le
2n\,M^{o(1)}.
}
\tag{11}
\]

Without using score injectivity one may replace the absolute constant by the bounded cubic root multiplicity; the exponent is unchanged.

## 2. Weighted cap

Every target record has
\[
b_d=\frac1{n^2N_{h(d)}}\le n^{-2}.
\]
Combining with (11),
\[
\boxed{
\sum_{d:\ C_d=D,\ s_1(d)=\sigma}b_d
\le
n^{-1+o(1)}.
}
\tag{12}
\]

Any additional restriction in \(\Lambda_q\), endpoint-disjointness, exact lifts, A02/B03 codes, row dyadics or physical role colours only decreases this mass.

Hence for every fixed source \(q\),
\[
\boxed{
\sup_{D,\sigma,\rho}
\sum_{\substack{
d:\ C_d=D,\ s_1(d)=\sigma,\\
\Lambda_q(d)=\rho
}}
b_d
\le
n^{-1+o(1)}.
}
\tag{13}
\]

This proves the sufficient mass target proposed by the recoupling obstruction checkpoint, without needing a pointwise \(M^{o(1)}\) fibre for \(\Lambda_q\).

## 3. Orthogonal target vertex decomposition

Let
\[
\mathcal H
=
\bigoplus_{D,\sigma}
\mathcal H_{D,\sigma}.
\]
Every target vertex belongs to exactly one summand through its deterministic labels
\[
(C_d,s_1(d)).
\]

Thus retaining (3) is an isometry/partition, not a copy map.

Take arbitrary vectors
\[
h_{q,d}\in\mathcal H_{C_d,s_1(d)}.
\]

Using (2),
\[
F_q(\chi)
=
\sum_{D,\sigma}
\chi(r_1(q)-\sigma)
\sum_{\substack{d:\\C_d=D,\ s_1(d)=\sigma}}
b_d\,\chi(\Lambda_q(d))\,h_{q,d}.
\tag{14}
\]

The prefactor
\[
\chi(r_1(q)-\sigma)
\]
has modulus one and is common inside one orthogonal block. Hence
\[
\|F_q(\chi)\|^2
=
\sum_{D,\sigma}
\left\|
\sum_{d\in(D,\sigma)}
b_d\chi(\Lambda_q(d))h_{q,d}
\right\|^2.
\tag{15}
\]

## 4. Average the one actual character

Average (15) over the same multiplicative character already present in A01.

Character orthogonality groups targets by the actual recoupled label \(\Lambda_q(d)\):
\[
\mathbb E_\chi\|F_q(\chi)\|^2
=
\sum_{D,\sigma,\rho}
\left\|
\sum_{\substack{d\in(D,\sigma)\\
\Lambda_q(d)=\rho}}
b_dh_{q,d}
\right\|^2.
\tag{16}
\]

Weighted Cauchy gives
\[
\left\|
\sum_{d\in\mathcal C}
b_dh_d
\right\|^2
\le
\left(\sum_{d\in\mathcal C}b_d\right)
\left(\sum_{d\in\mathcal C}b_d\|h_d\|^2\right).
\tag{17}
\]

By (13), the first factor is at most \(n^{-1+o(1)}\). Summing the cells proves
\[
\boxed{
\mathbb E_{\chi}
\|F_q(\chi)\|^2
\ll
n^{-1+o(1)}
\sum_d b_d\|h_{q,d}\|^2.
}
\tag{18}
\]

Deleting the principal character changes the constant only by \(1+O(p^{-1})\), so (5) follows.

## 5. Compatibility with the additive A01 frequency

The native centered-variance amplitude also carries
\[
e_p(-\gamma(C_d-C_q)).
\]

For fixed source \(q\) and fixed target coordinate \(C_d=D\), this is a common unit scalar
\[
e_p(-\gamma(D-C_q)).
\]
Therefore it can be inserted into (14) without changing any norm or character orthogonality.

Equivalently, additive Parseval in \(\gamma\) and the direct-sum retention of \(C_d\) are two unitary descriptions of the same already-existing vertex coordinate.

No new additive projector is used.

## 6. Global one-sided consequence

Multiply (18) by the genuine source mass \(b_q\) and sum \(q\):
\[
\boxed{
\mathbb E_{\chi\ne1}
\sum_q b_q\|F_q(\chi)\|^2
\ll
n^{-1+o(1)}
\sum_{q,d}b_qb_d\|h_{q,d}\|^2.
}
\tag{19}
\]

This is the correctly typed native-character analogue of the desired forward Bessel gain.

It is stronger in typing than the earlier two-first-phase theorem because it applies directly to
\[
\chi(W_\square)
\]
and survives the exact recoupling no-go.

## 7. What remains

Equation (19) removes the **forward target synthesis** obstruction for the true native nonprincipal character.

It does not by itself give a second independent \(n^{-1}\), because only one character average exists.

For the scalar centered variance, a naive Cauchy over the source side gives only
\[
\mathcal Q_{\rm np}
\ll
n^{-1+o(1)}\mu^3,
\qquad
\mu=\sum_qb_q,
\]
which is the known \(A_t\le n^{5/3+o(1)}\) safe range after substituting \(\mu=A_t/n^2\).

Thus the surviving \(A_t\ge n^{5/3-o(1)}\) branch still needs one of:

1. a same-character **two-sided / TT\(^*\)** improvement using the source-side analogue of (12) without averaging \(\chi\) twice;
2. the already-forced root-private \(C_4\)-theta and genuine voltage carrier;
3. a physical extremizer showing that the one-sided \(n^{-1}\) is sharp.

The next analytic target is now sharply typed: the second moment of the recoupled forward Bessel family, not another local fibre theorem.

No global STATUS.md / HANDOFF.md edit is made.
