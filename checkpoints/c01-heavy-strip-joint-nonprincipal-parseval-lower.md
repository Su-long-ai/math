# C01 checkpoint — sub-square-root heavy strips force a genuine nonprincipal joint \((\gamma,\chi,\xi_H)\) mode

**Status: PROVED positive-to-signed bridge on the canonical unweighted heavy-strip source. Scalar eighth remains OPEN.**

This checkpoint uses the corrected canonical heavy-strip inverse
(\`f4676b3\`) and addresses the projection-order obstruction recorded in
\`c01-relative-h-projector-lower-no-go.md\`.

The key distinction is that a heavy CRT strip already contributes
**ordered leaf pairs** to the positive zero-curl source. We therefore apply
the existing q-native character and the genuine relative-voltage Fourier
coordinate to those pair atoms themselves.

Below the square-root strip length, discreteness forces a nonprincipal joint
mode at the **same pair-count scale**.

No second character and no extra projector normalization is introduced.

---

## 1. Canonical root-private strip

Fix one typical native prime pair and one canonical heavy strip from
\`f4676b3\`:

- two actual p-rows \(i\ne i'\);
- one exact nonzero q-native level \(h\);
- a globally root-private colour class
  \[
  \mathcal B=\{R_1,\dots,R_m\},
  \]
  with
  \[
  m\ge n^{\delta-o(1)}.
  \]

Every ordered pair
\[
(j,k),\qquad j\ne k,
\]
is then a genuine endpoint-disjoint zero-integer-curl rectangle.

Put
\[
T_0=m(m-1).
\tag{1}
\]

Use the standard q-native four-state coordinates of the ordered pair:

- additive native score shift
  \[
  \tau_{jk}\in\mathbf F_q;
  \]
- native nonzero product label
  \[
  c_{jk}\in\mathbf F_q^\times;
  \]
- the **actual relative graph-voltage / TT\(^*\)** coordinate already used
  by the physical native-frame upper,
  \[
  H_{jk}\in\mathbf F_q.
  \]

The coordinate \(H\) is not invented here. It is exactly the physical
relative-\(H\) variable whose bounded target fibres are proved in the recent
native-frame checkpoints.

---

## 2. Separate the already-paid coordinate axes

Let
\[
\mathcal P
=
\{(j,k):j\ne k,\ c_{jk}\ne0\}
\]
be the completely nonzero native-product sector and put
\[
T=|\mathcal P|.
\tag{2}
\]

If
\[
T<T_0/2,
\tag{3}
\]
then more than half of the strip's pair mass lies on
\[
\Delta A=0
\quad\text{or}\quad
\Delta B=0.
\]
Those are the existing q-native coordinate-axis branches and must be routed
to their already-separated ledger.

Hence the genuinely new branch may assume
\[
\boxed{
T\ge \frac12m(m-1).
}
\tag{4}
\]

Nothing below uses the deleted axis pairs.

---

## 3. Joint cell counts

For
\[
(\tau,H,c)
\in
\mathbf F_q\times\mathbf F_q\times\mathbf F_q^\times
\]
define
\[
N_{\tau,H,c}
=
\#\{(j,k)\in\mathcal P:
(\tau_{jk},H_{jk},c_{jk})=(\tau,H,c)\}.
\tag{5}
\]

Also put
\[
N_{\tau,H}
=
\sum_{c\ne0}N_{\tau,H,c}.
\tag{6}
\]

Then
\[
\sum_{\tau,H,c}N_{\tau,H,c}=T.
\tag{7}
\]

Since these are literal pair counts,
\[
\boxed{
\sum_{\tau,H,c}N_{\tau,H,c}^2
\ge
T.
}
\tag{8}
\]

This elementary integrality inequality is exactly what is absent in a
general complex-amplitude projection-order problem.

---

## 4. The one legitimate joint spectral family

For
\[
\gamma,\xi\in\mathbf F_q,
\qquad
\chi\in\widehat{\mathbf F_q^\times},
\]
define
\[
S_{\gamma,\xi,\chi}
=
\sum_{(j,k)\in\mathcal P}
e_q(\gamma\tau_{jk}+\xi H_{jk})
\chi(c_{jk}).
\tag{9}
\]

This uses:

- the genuine q-native additive score frequency \(\gamma\);
- the **same single** q-native multiplicative character \(\chi\);
- the genuine physical relative-voltage frequency \(\xi\).

No independent private phase is added.

Full orthogonality gives
\[
\boxed{
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
\sum_{\chi}
|S_{\gamma,\xi,\chi}|^2
=
\sum_{\tau,H,c}N_{\tau,H,c}^2.
}
\tag{10}
\]

For the principal multiplicative character,
\[
\boxed{
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
|S_{\gamma,\xi,1}|^2
=
\frac1{q-1}
\sum_{\tau,H}N_{\tau,H}^2.
}
\tag{11}
\]

Subtracting (11) from (10),
\[
\boxed{
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
\sum_{\chi\ne1}
|S_{\gamma,\xi,\chi}|^2
=
\sum_{\tau,H,c}N_{\tau,H,c}^2
-
\frac1{q-1}\sum_{\tau,H}N_{\tau,H}^2.
}
\tag{12}
\]

This is the exact joint nonprincipal variance.

---

## 5. Sub-square-root strips retain a constant fraction of the positive source

Since
\[
\sum_{\tau,H}N_{\tau,H}=T,
\]
we trivially have
\[
\sum_{\tau,H}N_{\tau,H}^2
\le T^2.
\tag{13}
\]

Combining (8), (12), and (13),
\[
\boxed{
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
\sum_{\chi\ne1}
|S_{\gamma,\xi,\chi}|^2
\ge
T-\frac{T^2}{q-1}.
}
\tag{14}
\]

Therefore if
\[
\boxed{
T\le\frac{q-1}{2},
}
\tag{15}
\]
then
\[
\boxed{
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
\sum_{\chi\ne1}
|S_{\gamma,\xi,\chi}|^2
\ge
\frac T2.
}
\tag{16}
\]

In particular at least one **actual nonprincipal joint mode** satisfies
\[
\boxed{
|S_{\gamma_*,\xi_*,\chi_*}|^2
\ge
\frac T2,
\qquad
\chi_*\ne1.
}
\tag{17}
\]

There is no \(q\)-pigeonhole loss: (16) is a normalized average.

Using (4), a sufficient strip-length condition is
\[
m(m-1)\le\frac{q-1}{2}.
\tag{18}
\]

Thus throughout the sub-square-root range
\[
\boxed{
m\le q^{1/2}/2
}
\tag{19}
\]
(up to harmless constants),
\[
\boxed{
|S_{\gamma_*,\xi_*,\chi_*}|^2
\gg m^2.
}
\tag{20}
\]

The positive zero-curl pair count and the signed joint spectral mode are at
the same polynomial scale.

---

## 6. Why this does not contradict the relative-H projection-order no-go

The previous no-go considered \(K\) aligned **leaf amplitudes**
\[
a_1,\dots,a_K.
\]
Their untwisted coherent square can be
\[
\left|\sum_i a_i\right|^2\asymp K^2,
\]
while Fourier resolution in \(H_i\) can leave only \(K\). That is a real
factor-\(K\) loss.

Here the positive CRT source on one heavy strip is already indexed by
ordered **leaf pairs**:
\[
T\asymp m^2.
\]

The joint spectral transform is applied to those \(T\) pair atoms. Even if
all triples
\[
(\tau_{jk},H_{jk},c_{jk})
\]
are distinct, (8) gives
\[
\sum N^2=T.
\]

So the most dispersed possible pair labelling still retains the full
\(T\)-scale after normalized joint Parseval.

The two situations have different operator order.

---

## 7. Exact dichotomy for the heavy-strip frontier

For every canonical polynomial root-private strip, after the already-paid
axis split, one has:

### Branch A: sub-square-root strip

If
\[
m^2\le(q-1)/2,
\]
then the positive zero-curl source furnishes an actual
\[
(\gamma_*,\chi_*,\xi_*)
\]
with
\[
\chi_*\ne1,
\qquad
|S_{\gamma_*,\xi_*,\chi_*}|^2\gg m^2.
\]

This is precisely the type of positive-to-signed lower requested by the
recent relative-native-frame TT\(^*\) upper. The next step is normalization:
insert the original cell/row coefficients into the same identity and compare
with the bounded relative-\(H\) target fibres.

### Branch B: super-square-root strip

If Branch A fails,
\[
\boxed{
m\gg q^{1/2}.
}
\tag{21}
\]

This is a genuine new concentration statement: the same exact nonzero
q-native level contains more than square-root-many root-private leaves on
one fixed p-row pair.

That branch should be routed to the positive cross-prime carrier /
stability machinery rather than another character projection.

Thus the former projection-order gap is reduced to one explicit density
threshold.

---

## 8. Weighted scope

Equations (10)--(12) remain exact for arbitrary complex pair coefficients,
but the lower bound (8) uses literal unit pair atoms.

The canonical heavy-strip inverse \`f4676b3\` is presently a genuine
rectangle-count statement, so the theorem above applies to that source
without changing its quantity.

A weighted reciprocal-row version requires the exact leaf/pair coefficient
normalization to be inserted **before** replacing (8) by a weighted atom
lower. This checkpoint does not silently claim such a weighted lower.

On a dyadic coefficient block an analogous estimate follows with the
corresponding minimum atom square, but its scalar exponent must be audited
against the original main lower separately.

---

## 9. Successor

The highest-value next calculation is now finite and typed:

1. take the mode \((\gamma_*,\chi_*,\xi_*)\) from (17);
2. use the genuine relative-native-frame target codegree (the 84-target
   theorem, including equal/moving potentials);
3. derive the fixed-mode weighted TT\(^*\)/Schatten upper with the original
   row/cell normalization;
4. compare it directly with the \(m^2\) lower in (20).

If the normalization closes, every sub-square-root heavy strip is paid.
If it does not, record the exact missing scalar factor.

No new \(H\)-projector and no second character may be introduced.
