# C04 checkpoint 24 — the physical single-character quotient phase is nonconstant; rooted holonomy is \(O(n)\)

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED one-character rooted holonomy theorem and \(n^{-1+o(1)}\) averaged fourth trace. Scalar eighth remains OPEN.

Checkpoint 23 shows that the current A03/B09 expansion supplies only the
diagonal phase
\[
\chi(\lambda)\overline{\chi(\mu)}
=
\chi(\theta),
\qquad
\theta:=\lambda/\mu,
\]
not two independent character averages.

This checkpoint proves that this **actual** one-character phase is still
algebraically nondegenerate.

For any two distinct clean source chords
\[
c_1\ne c_2,
\]
the target rational function
\[
\boxed{
F_{c_1,c_2}(d)
=
\frac{\theta(c_2,d)}{\theta(c_1,d)}
=
\frac{\lambda(c_2,d)/\lambda(c_1,d)}
     {\mu(c_2,d)/\mu(c_1,d)}
}
\tag{1}
\]
is nonconstant.

More quantitatively, for every nonzero constant \(C\),
\[
F_{c_1,c_2}(z,w)=C
\]
is a nonzero polynomial equation of total degree at most \(8\) after
clearing the standard unit denominators.

Hence for any physical root set \(A\),
\[
\boxed{
\#\{d=(z,w)\in A^2:F_{c_1,c_2}(d)=C\}
\le 8|A|.
}
\tag{2}
\]

Therefore, after fixing distinct \(c_1,c_2\) and one target \(d_1\), the
physical single-character rectangle condition
\[
H_\lambda=H_\mu
\]
has at most
\[
8n
\]
choices for the fourth chord \(d_2\).

This gives the unconditional one-character averaged trace bound
\[
\boxed{
\frac1{p-1}\sum_\chi
\|M_\chi\|_{S_4}^4
\ll
\alpha^4 n^7,
}
\tag{3}
\]
where
\[
M_\chi(c,d)
=
A_{cd}\chi(\lambda(c,d))
\overline{\chi(\mu(c,d))}
\]
and \(|A_{cd}|\le\alpha\).

At the genuine atom scale
\[
\alpha\le n^{-2+o(1)},
\]
(3) becomes
\[
\boxed{
\frac1{p-1}\sum_\chi
\|M_\chi\|_{S_4}^4
\ll n^{-1+o(1)}.
}
\tag{4}
\]

Thus the actual one-character geometry recovers **one full power** beyond
the positive scale, but it is still one factor \(n\) above C01's
independent-two-character \(n^{-2+o(1)}\) target.

The remaining power is now exactly a **source-pair aggregation** problem.

---

## 1. Explicit first and second B09 phases

Work with
\[
P_\kappa(X)=X^3+\kappa X,
\qquad
Q(a,b)=a^2+ab+b^2+\kappa.
\]

For a source chord
\[
c=(x,y)
\]
put
\[
j=x-y,\qquad
q=Q(x,y).
\]

For a target chord
\[
d=(z,w)
\]
put
\[
k_d=z-w,\qquad
q_d=Q(z,w).
\]

On the clean p-unit chart,
\[
jq=P_\kappa(x)-P_\kappa(y)\ne0.
\]

The first B09 phase is
\[
\boxed{
\lambda(c,d)
=
\frac{j q_d-k_d q}{jq}
=
\frac{q_d}{q}-\frac{k_d}{j}.
}
\tag{5}
\]

The switched phase is
\[
\boxed{
\mu(c,d)
=
\frac{
(z-x)Q(w,y)-(w-y)Q(z,x)
}{
(z-x)Q(z,x)
}.
}
\tag{6}
\]

All standard zero-phase and zero-denominator lanes are already separated;
they only remove points from the level set below.

---

## 2. Laurent test at infinity

Suppose, for contradiction, that for two source chords
\[
c_i=(x_i,y_i),\qquad i=1,2,
\]
the rational function (1) is constant.

Write
\[
j_i=x_i-y_i,\qquad
q_i=Q(x_i,y_i),\qquad
r_i=\frac{q_i}{j_i}.
\]

Test the target chord on the formal ray
\[
d_Z=(Z,tZ)
\]
over the function field in the independent parameter \(t\).

Put
\[
A(t)=1+t+t^2.
\]

From (5),
\[
\lambda_i(d_Z)
=
\frac{A(t)}{q_i}Z^2
-\frac{1-t}{j_i}Z
+\frac{\kappa}{q_i}.
\tag{7}
\]

Therefore
\[
\boxed{
\frac{\lambda_2}{\lambda_1}
=
\frac{q_1}{q_2}
\left[
1
-
\frac{1-t}{A(t)}(r_2-r_1)Z^{-1}
+O(Z^{-2})
\right].
}
\tag{8}
\]

A direct expansion of (6) gives
\[
\boxed{
\mu_i(d_Z)
=
-t(1-t)
+
(t+1)(y_i-tx_i)Z^{-1}
+
O(Z^{-2}).
}
\tag{9}
\]

Hence
\[
\frac{\mu_2}{\mu_1}
=
1
-
\frac{(t+1)\big[(y_2-y_1)-t(x_2-x_1)\big]}
{t(1-t)}
Z^{-1}
+
O(Z^{-2}).
\tag{10}
\]

If (1) were constant, its \(Z^{-1}\)-coefficient would vanish identically
as a rational function of \(t\).  Thus
\[
-\frac{1-t}{A(t)}(r_2-r_1)
+
\frac{(t+1)\big[(y_2-y_1)-t(x_2-x_1)\big]}
{t(1-t)}
=0.
\tag{11}
\]

Multiply by
\[
t(1-t)A(t).
\]
Writing
\[
\Delta x=x_2-x_1,\qquad
\Delta y=y_2-y_1,\qquad
\Delta r=r_2-r_1,
\]
one obtains the polynomial identity
\[
\boxed{
-t(1-t)^2\Delta r
+
(t+1)(t^2+t+1)(\Delta y-t\Delta x)
\equiv0.
}
\tag{12}
\]

The coefficient of \(t^4\) is
\[
-\Delta x,
\]
so
\[
\Delta x=0.
\]

The constant coefficient is
\[
\Delta y,
\]
so
\[
\Delta y=0.
\]

Therefore
\[
c_1=c_2,
\]
contradicting the assumption.

Thus
\[
\boxed{
c_1\ne c_2
\Longrightarrow
F_{c_1,c_2}\text{ is nonconstant}.
}
\tag{13}
\]

The argument is valid over every retained characteristic \(p>3\); no
asymptotic real analysis is involved.  The Laurent expansion is an identity
in the rational function field.

---

## 3. Degree of a quotient-phase level set

For fixed source \(c_i\),

- \(\lambda_i(z,w)\) has numerator of total degree at most \(2\) and a
  source-only nonzero denominator;
- \(\mu_i(z,w)=N_i(z,w)/D_i(z)\), where
  \[
  \deg N_i\le3,\qquad \deg D_i\le3.
  \]

Hence
\[
F
=
\frac{\lambda_2N_1D_2}
     {\lambda_1N_2D_1}
\]
up to a nonzero source-only scalar.

For fixed \(C\ne0\),
\[
F=C
\]
becomes
\[
\boxed{
\lambda_2N_1D_2
-
C\lambda_1N_2D_1
=
0,
}
\tag{14}
\]
after clearing source denominators.

The total degree is at most
\[
2+3+3=8.
\]

By (13), (14) is not the zero polynomial.

The Cartesian Schwartz--Zippel bound therefore gives
\[
\boxed{
\#\{(z,w)\in A^2:F(z,w)=C\}
\le8n.
}
\tag{15}
\]

Any p-unit, endpoint-disjoint, exact-level or B09 code restriction only
thins this set.

---

## 4. Single-character holonomy count

Let
\[
\mathcal C\subseteq A^2,
\qquad
N:=|\mathcal C|\le n^2.
\]

For a clean rectangle
\[
(c_1,c_2;d_1,d_2),
\]
the actual character average survives exactly when
\[
H_\lambda=H_\mu.
\]

Equivalently,
\[
\boxed{
F_{c_1,c_2}(d_2)
=
F_{c_1,c_2}(d_1).
}
\tag{16}
\]

### Distinct sources

Choose

- \(c_1,c_2\): at most \(N^2\le n^4\) ordered choices;
- \(d_1\): at most \(N\le n^2\) choices.

Equation (15) leaves at most
\[
8n
\]
choices for \(d_2\).

Therefore
\[
\boxed{
\#\{\text{single-character holonomy rectangles with }c_1\ne c_2\}
\ll n^7.
}
\tag{17}
\]

### Equal sources

If
\[
c_1=c_2,
\]
the holonomy is automatically one.  There are at most
\[
N\cdot N^2\le n^6
\]
such rectangles.

Thus
\[
\boxed{
\#\{H_{\lambda/\mu}=1\}
\ll n^7.
}
\tag{18}
\]

The reverse rooted statement is identical by interchanging the chord roles.

---

## 5. Weighted trace consequence

Let
\[
|A_{cd}|\le\alpha
\]
on an arbitrary physical mask and define
\[
M_\chi(c,d)
=
A_{cd}\chi(\lambda(c,d))
\overline{\chi(\mu(c,d))}.
\]

Expand the fourth trace and average over the one actual character family.

Multiplicative-character orthogonality keeps exactly the rectangles counted
in (18).  Therefore
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{S_4}^4
\ll
\alpha^4 n^7.
}
\tag{19}
\]

At
\[
\alpha=n^{-2+o(1)},
\]
\[
\alpha^4n^7
=
\boxed{n^{-1+o(1)}}.
\tag{20}
\]

This is stable under arbitrary deletion of physical edges and standard
dyadic amplitude decomposition.

---

## 6. Exact remaining gap

The independent-two-character theorem reaches \(n^6\) rectangles because
the first character separately forces
\[
r(c_1)=r(c_2)
\quad\text{or}\quad
r(d_1)=r(d_2),
\]
cutting one factor \(n\), while the second character supplies the rooted
\(O(n)\) closing.

The physical one-character quotient supplies only the rooted closing.

Thus the remaining one power has a precise meaning:

\[
\boxed{
\text{gain one factor }n
\text{ in the source-pair population before applying (15).}
}
\tag{21}
\]

Possible existing sources of exactly this factor are:

- original row normalization / determinant flatness;
- C04 checkpoint 21's mixed-color codegree after a legitimate color
  square-function insertion;
- C01's potential-point/cofactor-phase bounded-degree transfer;
- C02's joint \((J,\tau)\) third-scale theorem.

Do not seek another target-fibre bound: (15) is already sharp at the
dimension level.  The successor must reduce the effective source-pair
energy.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
