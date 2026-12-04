# C4 / B09: native vertical mu is only the gap-center slope

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact same-score simplification of the symmetric B09 factor. On a native fixed-increment transition (pmid D), the vertical (mu)-value is the two-to-one rational function
[
mu=rac{4sigma}{sigma^2-1},
qquad
sigma=rac{Delta(	ext{chord center})}{Delta(	ext{ordinary gap})}.
]
Thus the vertical (mu) factors in the B09 principal cross-ratio have no hidden center dimension. The only remaining genuinely pair-dependent freedom is in the horizontal (mu) factors.

This continues
`c4-transition-mu-as-third-coordinate.md`,
`c4-l2-b09-lambda-mu-crossratio.md`, and
`c4-b09-native-three-ratio-normal-form.md`.

---

## 1. Gap-center coordinates

Work with
[
P_kappa(X)=X^3+kappa X.
]

For two oriented chord states
[
c=(x,y),qquad d=(z,w),
]
write
[
j=x-y,qquad S=x+y,
]
[
k=z-w,qquad T=z+w.
]

Their exact chord scores are
[
V(c)=rac{j(j^2+3S^2+4kappa)}4,
qquad
V(d)=rac{k(k^2+3T^2+4kappa)}4.
	ag{1}
]

Put the transition differences
[
oxed{
A=k-j,qquad q=T-S.
}
	ag{2}
]

The literal symmetric B09 factor is
[
mu(c,d)
=
rac{
(z-x)Q_kappa(w,y)-(w-y)Q_kappa(z,x)
}{
(z-x)Q_kappa(z,x)
}.
	ag{3}
]

---

## 2. Exact off-level identity

Direct expansion gives the rational identity
[
oxed{
mu(c,d)-rac{4Aq}{q^2-A^2}
=
-rac{
8igl(V(d)-V(c)igr)
}{
(q-A),mathcal D(j,k,S,T)
},
}
	ag{4}
]
where
[
mathcal D
=
S^2+ST+2Sj+Sk+T^2+Tj+2Tk+j^2+jk+k^2+4kappa.
	ag{5}
]

Indeed, after putting (3) over the denominator of the second term, the
numerator of the difference is
[
2igl(
3S^2j-3T^2k+j^3+4kappa j-k^3-4kappa k
igr)
=
-8(V(d)-V(c)).
]

Thus the simplification below is not an asymptotic or a fitted finite-field
identity; it is the exact remainder after the physical score difference is
removed.

---

## 3. Same-score simplification

Suppose
[
V(d)equiv V(c)pmod p
	ag{6}
]
on a clean good-prime chart.  Then (4) gives
[
oxed{
mu(c,d)
=
rac{4Aq}{q^2-A^2}
pmod p.
}
	ag{7}
]

For a native fixed-increment transition
[
V(d)-V(c)=D,qquad pmid D,
]
condition (6) is automatic.

The factors
[
q-A,qquad q+A
]
have a direct physical meaning:
[
q=A
Longleftrightarrow
T-S=k-j
Longleftrightarrow
w=y,
]
[
q=-A
Longleftrightarrow
T-S=-(k-j)
Longleftrightarrow
z=x.
	ag{8}
]

Hence on the root-disjoint transition carrier both are nonzero.  No new
denominator chart is introduced by (7).

---

## 4. Projective slope form

On the generic ordinary-defect lane
[
A
e0,
]
define
[
oxed{
sigma=rac qA
=
rac{(z+w)-(x+y)}{(z-w)-(x-y)}.
}
	ag{9}
]

Then
[
oxed{
mu
=
rac{4sigma}{sigma^2-1}.
}
	ag{10}
]

Conversely a prescribed nonzero (mu) gives
[
musigma^2-4sigma-mu=0.
	ag{11}
]
Thus
[
oxed{
mu
Longrightarrow
{sigma,-1/sigma}.
}
	ag{12}
]

The only ambiguity is the involution
[
sigmamapsto-1/sigma.
]

At (mu=0), equation (7) forces (Aq=0); the (A=0) equal-gap branch
and the (q=0) equal-center branch are bounded-degree transition
degeneracies and may be kept separate.

---

## 5. Relation to the exact transition labels

The raw ordinary transition defect is exactly
[
A=k-j.
]

The raw quadratic defect is
[
B=kT-jS.
]

The curved defect is
[
C=kT^2-jS^2.
]

Introduce
[
m=j+k,qquad p_0=S+T.
]
Then
[
2B=A p_0+m q,
	ag{13}
]
and
[
4C=A(p_0^2+q^2)+2mp_0q.
	ag{14}
]

The Kummer identity is
[
3Am^2
=
16D-12C-A^3-16kappa A.
	ag{15}
]

So on the native prime (pmid D):

- ((A,C)) determines (m^2);
- (mu) determines (q/A) up to (12);
- then (B) determines (p_0) linearly through (13), away from (A=0).

This makes the earlier statement that (mu) can replace (B) as the last
local coordinate completely explicit on the native chart.

---

## 6. Consequence for a principal C4 ladder

For a root-disjoint parallel pair
[
E=(a,b),qquad F=(a',b')
]
at common native increment (D), the principal identity is
[
operatorname{CR}_lambda
=
rac{mu(a,b)mu(a',b')}
{mu(a,a')mu(b,b')}.
	ag{16}
]

The two vertical factors are now
[
oxed{
mu(a,b)=f(sigma_E),
qquad
mu(a',b')=f(sigma_F),
qquad
f(s)=rac{4s}{s^2-1}.
}
	ag{17}
]

Therefore they are merely two-valued rational images of the two individual
transition slope defects.

The genuinely pair-dependent part of the symmetric cross-ratio is entirely
[
oxed{
mu(a,a')mu(b,b').
}
	ag{18}
]

So a dimension-two modular principal escape cannot hide its exceptional
freedom in the two vertical (mu)'s.  After the exact Kummer/native-ratio
compression, any remaining exceptional dimension must be carried by the
**horizontal symmetric kernel** between the two transitions.

This is sharper than the previous statement that the freedom lies
somewhere in the four-factor (mu)-cross-ratio.

---

## 7. Interaction with the three-ratio lambda normal form

The lambda side already has
[
operatorname{CR}_lambda
=
rac{
R(Lambda_E-1)(Lambda_F-1)
}{
(R-1)(Lambda_FR-Lambda_E)
},
	ag{19}
]
where (Lambda_E,Lambda_F) are two-valued Kummer functions and (R) is
the horizontal source lambda ratio.

Using (17), principality becomes
[
oxed{
mu(a,a')mu(b,b')
=
f(sigma_E)f(sigma_F)
rac{
(R-1)(Lambda_FR-Lambda_E)
}{
R(Lambda_E-1)(Lambda_F-1)
}.
}
	ag{20}
]

All terms on the right are vertex/local transition data plus the single
horizontal source ratio (R).

Thus the full surviving principal equation is reduced to one statement
about the **product of the two horizontal (mu)-kernels**.

---

## 8. Updated successor

For the two root-disjoint pairings of one hollow C4, form their two
horizontal products
[
M_h^{(1)}
=
mu(a,a')mu(b,b'),
qquad
M_h^{(2)}
=
mu(	ilde a,	ilde a')mu(	ilde b,	ilde b').
]

The vertical (mu) data and all lambda projective data are now finite
algebraic covers of exact local transition labels.  Hence the remaining
crossed-principal component classification can focus only on the joint map
[
oxed{
(M_h^{(1)},M_h^{(2)}).
}
]

If its image on a power-rich escape is one-dimensional, it gives the desired
bounded-degree carrier.  If it is two-dimensional, the two crossed
principal equations should be independent and force a modular dimension
drop.

**Main scalar theorem remains OPEN.**
