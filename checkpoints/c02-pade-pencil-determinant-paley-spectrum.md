# C02 checkpoint — a clustered Padé pencil is a determinant-one line and has exact Paley resultant spectrum

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact algebraic/spectral interface for the clustered Padé-pencil branch. Scalar eighth remains OPEN. No new character projector is introduced.

The positive resultant cohort on main reduces one clustered branch to a true
raw quartet pencil over the second prime field:
\[
U_v=U_0+vA,\qquad V_v=V_0+vB,
\tag{1}
\]
where

- \(U_0,V_0\) are coprime monic quadratics;
- \(\deg A,\deg B<2\);
- the unique Bézout normalization is
  \[
  \boxed{A V_0-B U_0=1;}
  \tag{2}
  \]
- all selected parameters \(v\) are distinct on the root-injective physical
  support.

This checkpoint records two consequences which are stronger than the
previous square-difference resultant formula.

First,
\[
\boxed{
U_vV_w-V_vU_w=v-w.
}
\tag{3}
\]
Thus the entire clustered family is a determinant-one projective line:
different pencil members have a constant polynomial wedge.

Second, for every multiplicative character \(\chi\) of
\(\mathbf F_q^\times\), any **already-retained** character of the physical
upper-pair cross-resultant has kernel
\[
\chi(\operatorname{Res}(U_v,U_w))
=
\chi(C_U)\,\chi^2(w-v),
\qquad
C_U=\operatorname{Res}(U_0,A)\ne0.
\tag{4}
\]
Hence on any parameter subset \(\mathcal V\subset\mathbf F_q\),

- if \(\chi^2\) is nontrivial, the compressed operator norm is at most
  \[
  \boxed{\sqrt q;}
  \tag{5}
  \]
- if \(\chi^2=1\), the kernel is constant off the diagonal and may have norm
  \[
  |\mathcal V|-1.
  \tag{6}
  \]

Likewise the lower-pair cross-resultant gives the same statement with
\(C_V=\operatorname{Res}(V_0,B)\). If an existing physical character occurs
on the **product** of the two cross-resultants, its pencil kernel is
\[
\chi(C_UC_V)\chi^4(w-v),
\tag{7}
\]
so every mode with \(\chi^4\ne1\) has the same \(\sqrt q\) bound.

Therefore the clustered Padé branch has a completely explicit spectral
classification:

> every non-low-order multiplicative mode is Paley-size; the only modes
> capable of full coherence are the principal/quadratic modes for one
> resultant, or the order-dividing-four modes for the product.

This is a structural interface only. The second prime \(q\) in the positive
resultant supplier is not itself a free Mellin projector, so (5) may be used
only when the native scalar proof has already retained the corresponding
physical multiplicative character.

---

## 1. Exact determinant-one identity

Starting from (1),
\[
\begin{aligned}
U_vV_w-V_vU_w
&=(U_0+vA)(V_0+wB)-(V_0+vB)(U_0+wA)\\
&=w(U_0B-V_0A)+v(AV_0-BU_0).
\end{aligned}
\]
By (2),
\[
AV_0-BU_0=1,
\qquad
U_0B-V_0A=-1.
\]
Therefore
\[
U_vV_w-V_vU_w=v-w,
\]
proving (3).

In particular \(U_v,V_v\) remain coprime for every live parameter, and two
different pencil members cannot share a common raw root across the same
upper/lower role in a way compatible with (3).

---

## 2. Upper-pair resultant

Fix \(v\ne w\). Since
\[
U_w=U_v+(w-v)A,
\]
evaluate at the two roots \(\alpha_1,\alpha_2\) of the monic quadratic
\(U_v\):
\[
U_w(\alpha_i)=(w-v)A(\alpha_i).
\]
Hence
\[
\operatorname{Res}(U_v,U_w)
=
(w-v)^2\operatorname{Res}(U_v,A).
\tag{8}
\]

But reduction modulo \(A\) gives
\[
U_v\equiv U_0\pmod A,
\]
so
\[
\operatorname{Res}(U_v,A)=\operatorname{Res}(U_0,A)=:C_U.
\tag{9}
\]
Thus
\[
\boxed{
\operatorname{Res}(U_v,U_w)=C_U(w-v)^2.
}
\tag{10}
\]

The main Padé-pencil theorem already implies \(C_U\ne0\); otherwise \(A\)
would share a root with \(U_0\), contradicting the coprime Bézout setup.

Exactly the same proof gives
\[
\boxed{
\operatorname{Res}(V_v,V_w)=C_V(w-v)^2,
\qquad
C_V=\operatorname{Res}(V_0,B)\ne0.
}
\tag{11}
\]

---

## 3. Character kernel

Extend every nonprincipal multiplicative character to zero by
\[
\chi(0)=0.
\]
For \(v\ne w\), (10) gives
\[
\chi(\operatorname{Res}(U_v,U_w))
=
\chi(C_U)\chi^2(w-v).
\tag{12}
\]

Let
\[
\psi=\chi^2.
\]
On the full additive group \(\mathbf F_q\), the convolution operator
\[
(T_\psi f)(v)
=
\sum_w\psi(w-v)f(w)
\tag{13}
\]
is diagonalized by additive characters.

If \(\psi\) is nontrivial, every additive Fourier multiplier is a Gauss sum
of modulus
\[
\sqrt q.
\]
Therefore
\[
\boxed{\|T_\psi\|_{2\to2}=\sqrt q.}
\tag{14}
\]

The matrix on an arbitrary physical parameter subset
\[
\mathcal V\subset\mathbf F_q
\]
is a compression of (13), so
\[
\boxed{
\left\|
\bigl[
\chi(\operatorname{Res}(U_v,U_w))
\bigr]_{v,w\in\mathcal V}
\right\|_{2\to2}
\le\sqrt q
}
\tag{15}
\]
whenever \(\chi^2\ne1\).

If \(\chi^2=1\), then for \(v\ne w\)
\[
\chi(\operatorname{Res}(U_v,U_w))=\chi(C_U),
\]
so the off-diagonal kernel is a scalar multiple of
\[
J-I.
\]
Its norm on \(|\mathcal V|=m\) parameters is
\[
m-1.
\tag{16}
\]

This exceptional coherence is genuine, not a defect in the proof.

---

## 4. Product of upper and lower cross-resultants

Multiplying (10) and (11),
\[
\boxed{
\operatorname{Res}(U_v,U_w)
\operatorname{Res}(V_v,V_w)
=
C_UC_V(w-v)^4.
}
\tag{17}
\]

Thus an already-existing physical character on this product has kernel
\[
\chi(C_UC_V)\chi^4(w-v).
\tag{18}
\]

The identical Fourier argument gives
\[
\boxed{
\|K_\chi\|_{2\to2}\le\sqrt q
\quad\text{if}\quad
\chi^4\ne1.
}
\tag{19}
\]

The only possible fully coherent modes have order dividing four.

---

## 5. Relation to the current C02 branch

The latest positive support theorem gives a polynomial private cohort at one
fixed
\[
(t,K\bmod q)
\]
and then the dichotomy:

1. many distinct reduced canonical points on the common smooth elliptic
   reduction; or
2. many raw records sharing one reduced point, hence lying on one Padé
   pencil (1).

This checkpoint completely resolves the **multiplicative spectrum of
cross-resultants inside branch 2**.

It says that the clustered pencil is not an arbitrary dense book. As soon as
a genuine multiplicative character already present in the scalar carrier
sees one of the cross-resultants, every mode except a finite low-order menu
has square-root cancellation at the operator level.

However:

- the positive second-prime mark \(q\mid K_x-K_y\) is not itself a
  multiplicative Fourier average;
- one may not introduce a fresh character of (10) merely because (10)
  exists;
- the quadratic/order-four exceptional modes are real and must be handled
  structurally if they are the only native modes available.

So the correct next test is a **typing question**:

> does the original scalar/A03/A04/B09 carrier already contain a character
> of the upper cross-resultant, lower cross-resultant, or their product on
> this exact clustered cohort?

If yes, (15)/(19) is immediately available with no new projector. If not,
the pencil theorem remains a deterministic algebraic colour and the next
integer-lift argument must use (3) or the low-order exceptional structure
directly.

No global STATUS.md / HANDOFF.md edit is made.
