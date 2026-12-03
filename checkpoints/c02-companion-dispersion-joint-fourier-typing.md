# C02 correction — CP94 companion dispersion is an auxiliary same-record transform, not the existing CP20 walk Fourier coordinate

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** CORRECTION / PARTIAL RETRACTION. The same-record Fourier/Parseval identity below is algebraically correct, including its weighted form. The earlier claim that it is already the scalar CP20 two-port joint Fourier average is false.

## Correct typing

Fix one CP94 heavy first-port fibre
\[
e,\qquad d\ne0,\qquad b\in G,
\]
with
\[
A=\{s:s,s+d\in\mathcal B,\ \partial_d\ell_e(s)=b\}.
\]

On the **same ordered physical record pair** define
\[
c(s)=\partial_d\rho_e(s).
\]

The auxiliary same-record product
\[
W_e^{\rm aux}(s)
=
\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}
\]
does satisfy
\[
\boxed{
\partial_dW_e^{\rm aux}(s)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}.
}
\tag{1}
\]

Hence the collision energy of \(c(s)\) is exactly the collision energy of
the auxiliary complete same-record derivative, and ordinary Fourier
orthogonality on
\[
G=\mathbf F_r\times\mathbf F_r^\times
\]
gives the valid identity
\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_{s\in A}
\gamma_{\xi,\chi}
\bigl(\partial_dW_e^{\rm aux}(s)\bigr)
\right|^2
=
\sum_c n(c)^2.
}
\tag{2}
\]

The weighted dyadic analogue is also valid.

However, **(2) is not automatically a scalar operator estimate.**

C08 CP20 defines the genuine two-port walk using two independent outer
leaves:
\[
\boxed{
W=(s,e,u),
}
\]
with
\[
\boxed{
W_e^{\rm CP20}(s,u)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
}
\tag{3}
\]

The right leaf \(u\) is not the same physical record as the left leaf
\(s\). On the actual polarized cross-code carrier the diagonal \(u=s\) is
not part of the generic support.

Therefore
\[
W_e^{\rm aux}(s)
\ne
W_e^{\rm CP20}(s,u)
\]
as operator states.

So the former conclusion

> CP94 Branch B is already typed to the existing scalar joint Fourier
> family

is withdrawn.

---

## 1. Algebraic auxiliary identity

For any label-valued function \(F\),
\[
\partial_dF(s)=F(s+d)F(s)^{-1}.
\]

Thus
\[
\begin{aligned}
\partial_dW_e^{\rm aux}(s)
&=
\ell_e(s+d)^{\varepsilon_L}
\rho_e(s+d)^{\varepsilon_R}
\ell_e(s)^{-\varepsilon_L}
\rho_e(s)^{-\varepsilon_R}\\
&=
(\partial_d\ell_e(s))^{\varepsilon_L}
(\partial_d\rho_e(s))^{\varepsilon_R}.
\end{aligned}
\]
On \(A\),
\[
\partial_d\ell_e=b,
\]
giving (1).

The map
\[
c\mapsto b^{\varepsilon_L}c^{\varepsilon_R}
\]
is a bijection of \(G\), so the two collision energies are equal.

Nothing in this algebra is retracted.

---

## 2. Auxiliary Fourier identity

Let
\[
\gamma_{\xi,\chi}(z,u)=e_r(\xi z)\chi(u).
\]

Parseval on the finite abelian group \(G\) gives (2).

If the physical pair weights are dyadically comparable, then with
\[
N_w(c)=\sum_{s:c(s)=c}w_s
\]
one similarly has
\[
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_s
w_s\gamma_{\xi,\chi}
(\partial_dW_e^{\rm aux}(s))
\right|^2
=
\sum_cN_w(c)^2.
\tag{4}
\]

Thus CP94 companion dispersion remains a genuine arithmetic \(L^2\)
delocalization statement.

---

## 3. Why this is not CP20

The CP20 word is two-argument:
\[
W_e^{\rm CP20}(s,u)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
\]

Its derivative under a synchronized pair of actual left/right moves is
\[
\partial_{d_L,d_R}
W_e^{\rm CP20}(s,u)
=
(\partial_{d_L}\ell_e(s))^{\varepsilon_L}
(\partial_{d_R}\rho_e(u))^{\varepsilon_R}.
\tag{5}
\]

Equation (5) is a legal scalar word coordinate only when the second factor
comes from an actual right-role leaf \(u\).

CP94 instead evaluates the alternate port on the same left record
\[
u=s.
\]

No theorem currently identifies this diagonal auxiliary state with the
actual CP20 support, and C08 explicitly verifies that the generic
cross-code carrier excludes that diagonal.

Therefore the same character family is **not** sufficient typing.  The
physical arity must also match.

---

## 4. What would make the dispersion usable

Any one of the following would repair the typing:

1. an intertwining/lower theorem retaining the joint same-record vertex
   label
   \[
   (\ell_e(s),\rho_e(s))
   \]
   before the left/right role projection;
2. a bounded-copy deterministic map from the same-record companion
   \(\rho_e(s)\) to an already-retained actual right leaf;
3. a synchronization theorem producing actual independent right leaves
   \(u\) with a fixed relation to \(s\), after which (5) applies.

C04 CP92 is an example of option 3:
\[
\partial_{d_L}\ell_f(x)=c,
\qquad
\partial_{d_R}\rho_f(x+t)=c^{-1},
\]
with \(x\) and \(x+t\) genuine distinct role-correct leaves.

---

## 5. Surviving CP94 dichotomy

CP94 remains useful arithmetically.

### Branch A — companion concentration
One
\[
c_*
\]
occurs on a near-linear family of the same ordered record pairs. Then fixed
\[
(d,b,c_*)
\]
is the legitimate companion-complete two-record curve-scale object and is
routed to the terminal-curve/cross-prime theorem.

### Branch B — companion dispersion
\[
\sum_c n(c)^2
\le
K^{-\delta}|A|^2.
\]

This is real same-record arithmetic delocalization, but no scalar saving is
claimed until one of the three typing bridges above is proved.

---

## 6. Current successor

Do not use (2) or (4) as the CP20 scalar Fourier norm.

The type-correct successor is the synchronized two-port CP92 object:
\[
\ell_f(x+d_L)\rho_f(x+t+d_R)
=
\ell_f(x)\rho_f(x+t),
\]
where the two factors use genuine left/right leaves.

Alternatively prove a bounded-copy intertwiner from the same-record
companion to an actual CP20 right leaf.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
