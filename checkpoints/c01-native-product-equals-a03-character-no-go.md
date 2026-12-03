# C01 checkpoint — the native product character and the A03/B09 cofactor character are the same transform; scalar principal summation kills all nonprincipal holonomy

**Status: PROVED exact character-typing identity / no-go. Scalar eighth remains OPEN.**

This checkpoint resolves the integration question left by the native four-state
and arbitrary-cycle cofactor-character checkpoints.

There are **not two independent multiplicative-character variables** in the
current proof architecture.

The native four-state product label used by C01/main is exactly the A03
centered residue:
\[
\boxed{
z
=
-(A_1-A_0)(B_1-B_0)
=
W_\square
}
\tag{1}
\]
under the sign convention of the fixed-carry four-state theorem.

Therefore

- the Mellin character \(\chi(z)\) used to analyze the native
  difference-product code;
- the A03 multiplicative inversion character \(\chi(W_\square)\);
- the B09/A03 paired cofactor-character factorization

are the **same character variable**.

Consequently, after the scalar same-carry expression coherently sums over
all nonzero product values \(z=W_\square\), every nonprincipal character is
annihilated exactly.  The scalar principal mode contains only
\(\chi=\mathbf1\).

This means the \(n^{-1+o(1)}\) arbitrary-cycle cofactor-character trace gain
cannot be stacked on top of the native product decomposition to control the
same-carry principal scalar mass.

---

## 1. Exact label identity

For two physical diagonal edges
\[
e_0=(U_0,V_0),\qquad e_1=(U_1,V_1)
\]
on the same exact scalar level, A03 defines
\[
\xi=A(U_1)-A(U_0),
\qquad
\zeta=B(V_1)-B(V_0).
\tag{2}
\]

The character-twisted switching note proves
\[
\boxed{
W_\square=-\xi\zeta.
}
\tag{3}
\]

The native C01/main four-state array uses
\[
z
=
-(A_{e'}-A_e)(B_{e'}-B_e).
\tag{4}
\]

Thus, after identifying \(e=e_0,e'=e_1\),
\[
\boxed{z=W_\square.}
\tag{5}
\]

There is no normalization factor and no additional residue coordinate.

---

## 2. Exact character factorization

A03 proves for every multiplicative character \(\chi\)
\[
\chi(W_\square)
=
\chi(-1)\chi(\xi)\chi(\zeta).
\tag{6}
\]

Together with the true physical rank-one switching coefficient,
\[
E_{00}\overline{E_{11}}
=
\bigl[B_{U_0}\overline{B_{U_1}}\bigr]
\bigl[B_{V_1}\overline{B_{V_0}}\bigr],
\]
this gives
\[
\boxed{
E_{00}\overline{E_{11}}\chi(z)
=
\chi(-1)
\bigl[
B_{U_0}\overline{B_{U_1}}\chi(\xi)
\bigr]
\bigl[
B_{V_1}\overline{B_{V_0}}\chi(\zeta)
\bigr].
}
\tag{7}
\]

This is exactly the character later carried through the B09 paired
cofactor/Jacobi representation.

Hence the B09 character is not an additional independent average available
after the native \(z\)-Mellin transform.

---

## 3. Residue inversion and the scalar coherent sum

For every prescribed nonzero centered residue \(w\),
\[
1_{\{W_\square=w\}}
=
\frac1{p-1}
\sum_\chi
\chi(W_\square)\overline{\chi(w)}.
\tag{8}
\]

Now sum over **all**
\[
w\in\mathbf F_p^\times.
\]

Then
\[
\begin{aligned}
1_{\{W_\square\ne0\}}
&=
\sum_{w\ne0}1_{\{W_\square=w\}}\\
&=
\frac1{p-1}
\sum_\chi
\chi(W_\square)
\sum_{w\ne0}\overline{\chi(w)}.
\end{aligned}
\tag{9}
\]

Character orthogonality gives
\[
\sum_{w\ne0}\overline{\chi(w)}
=
\begin{cases}
p-1,&\chi=\mathbf1,\\
0,&\chi\ne\mathbf1.
\end{cases}
\tag{10}
\]

Therefore
\[
\boxed{
1_{\{W_\square\ne0\}}
=
\mathbf1_{\rm mult}(W_\square),
}
\tag{11}
\]
where the right side is exactly the principal multiplicative character
extended by zero at \(0\).

So coherent summation over the native product label projects the entire A03
character family onto
\[
\boxed{\chi=\mathbf1.}
\tag{12}
\]

---

## 4. Same-carry scalar principal mode

Let
\[
C_{p,t}(\chi)
=
\sum_{e_0,e_1\in E_{p,t}}
\lambda_{e_0}\lambda_{e_1}
E_{e_0}\overline{E_{e_1}}
\chi(W_\square(e_0,e_1))
\tag{13}
\]
be A03's genuine row-normalized character-twisted collision form.

Then on the nonzero-product branch,
\[
\boxed{
C_{p,t}(\mathbf1)
=
\sum_{\substack{e_0,e_1\in E_{p,t}\\
W_\square(e_0,e_1)\ne0}}
\lambda_{e_0}\lambda_{e_1}
E_{e_0}\overline{E_{e_1}}.
}
\tag{14}
\]

This is precisely the nonzero-product part of the same-carry scalar linear
mass.

Equivalently, if
\[
H_0(\tau,z)
\]
is the native fixed-carry four-state array,
\[
\boxed{
C_{p,t}(\mathbf1)
=
\sum_{\tau}\sum_{z\ne0}H_{0,t}(\tau,z).
}
\tag{15}
\]

Thus the previous principal-product-mode audit and A03's principal
character are the same object.

---

## 5. Consequence for the arbitrary-cycle character theorem

C01's arbitrary-cycle theorem proves, for the genuine B09/cofactor character
family,
\[
\frac1{p-1}\sum_\chi
\|T_\chi\|_{S_{2k}}^{2k}
\ll n^{-1+o(1)}
\]
under the fixed normalized-row mass caps.

This remains a valid and strong theorem.

But it cannot be applied as an additional gain to (14), because (14) has
already projected the same character variable to
\[
\chi=\mathbf1.
\]

At the principal character,
\[
\chi(\lambda)\overline{\chi(\mu)}=1
\]
on every nonzero physical phase point.  All cofactor/Jacobi holonomy
disappears.

Hence the tempting chain
\[
\text{native product character}
+
\text{B09 cofactor character}
\]
does **not** provide two orthogonal savings.  It is one character written
in two physical coordinate systems.

---

## 6. Exact success condition for using the nonprincipal theorem

The nonprincipal cofactor-character estimate becomes relevant to the scalar
problem only if one first proves that a fixed-power part of the scalar
excess survives after **centering in \(W_\square\)**, for example
\[
\sum_{\chi\ne\mathbf1}|C_{p,t}(\chi)|^2
\]
is power-large, or equivalently that the scalar lower cannot be supported
almost entirely by the principal \(W_\square\)-mode.

No such lower transfer is currently proved.

A lower bound only on
\[
C_{p,t}(\mathbf1)
\]
cannot use the nonprincipal holonomy theorem.

---

## 7. Correct principal-mode successor

The owner-routed C01 problem is therefore now exact:

\[
\boxed{
\text{bound the untwisted same-carry form }
C_{p,t}(\mathbf1)
\text{ directly.}
}
\tag{16}
\]

Existing fixed-\(t\) rank-one analysis already gives the matching-safe
dichotomy
\[
\mathcal E_t
\ll
n^{-1+o(1)}
\sqrt{W_p(t)H_p(t)}.
\]

Thus:

- subpower matching-cover / harmonic-product branch is paid;
- fixed-power failure forces the known superlinear exact-\(t\) cycle-rich
  carrier;
- but the B09 multiplicative character cannot be invoked on that carrier
  unless another **independent already-present** non-coboundary observable
  is found.

This is the first irrecoverable typing point for the proposed
character-based scalar closure.

No global STATUS.md or HANDOFF edit is made.
