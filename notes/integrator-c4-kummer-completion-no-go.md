# Main integrator — completing the Cayley-Ceva Kummer companion row to the finite field is maximally non-sharp

**Status: PROVED no-go for a tempting Weil/Kummer completion of the A1 triangle operator. The physical exact-score square-root theorem remains OPEN.**

A1 reduces the genuine tangent-Ceva branch to the Hermitian kernel
[
K_chi(e,f)
=
sum_{substack{g	ext{ actual}\ d_g=d_f-d_e}}
chi!left(rac{Z_g-Z_f}{Z_g-Z_e}ight),
	ag{1}
]
where (d_e) is the exact integer cubic chord score and (Z_e) is the
critical-point Cayley chord label.

The desired theorem is
[
|K_chi|_{2	o2}ll M^{o(1)}n
]
for (pasymp n).

Because the phase is a classical Kummer cross ratio, a natural attempt is to
replace the actual integer companion row in (1) by the complete finite-field
score row and then quote Weil/Deligne cancellation.

That completion has the wrong norm by a full factor (p).

---

## 1. Complete (score,Cayley) state plane

Ignore the bounded physical fibre and use the idealized complete state plane
[
mathcal X=mathbf F_p	imesmathbf F_p
]
with coordinates
[
e=(a,x),qquad
f=(b,y),
]
where (a,b) are score coordinates and (x,y) are Cayley labels.

For one nonprincipal multiplicative character (chi), define the completed
kernel
[
oxed{
K_chi^{m full}((a,x),(b,y))
=
sum_{zinmathbf F_p}
chi!left(rac{z-y}{z-x}ight),
}
	ag{2}
]
with the usual extension (chi(0)=0).

The companion score is already forced to
[
b-a,
]
so only its Cayley coordinate (z) is summed in (2).

---

## 2. Exact Kummer correlation

If (x=y), every nonzero term in (2) equals (1), hence
[
K_chi^{m full}((a,x),(b,x))=p-1.
	ag{3}
]

If (x
e y), the standard multiplicative-character correlation is
[
sum_z
chi(z-y)overline{chi(z-x)}
=
-1.
	ag{4}
]

Therefore the complete Cayley matrix is exactly
[
oxed{
C_chi=pI-J,
}
	ag{5}
]
independently of the order of the nonprincipal character.

The score coordinates (a,b) do not appear after completion, so
[
oxed{
K_chi^{m full}
=
J_potimes(pI-J).
}
	ag{6}
]

---

## 3. Its operator norm is p^2

The all-ones score matrix (J_p) has norm (p).

The matrix (pI-J) has eigenvalue (0) on constants and eigenvalue (p)
on their orthogonal complement.  Hence
[
oxed{
|K_chi^{m full}|_{2	o2}=p^2.
}
	ag{7}
]

At the measuring scale (pasymp n), this is a full factor (n) larger
than A1's required
[
O(n).
]

So the complete Kummer transform is not merely insufficient by a technical
constant: it sits exactly at the wrong polynomial scale.

---

## 4. Deleting the tangent-collision diagonal does not fix completion

The genuine Ceva branch has already paid every tangent-label collision, so
one may ask whether the problem in (7) is only the (x=y) diagonal.

Delete all entries with (x=y).  The completed Cayley matrix becomes
[
C_chi^{m off}=I-J,
	ag{8}
]
because the off-diagonal correlation remains (-1).

Thus
[
|C_chi^{m off}|=p-1,
]
and
[
oxed{
|J_potimes C_chi^{m off}|
=
p(p-1)
asymp p^2.
}
	ag{9}
]

Therefore even the all-brackets-nonzero completed operator is maximally
coherent at scale (p^2).

---

## 5. Consequence for the real A1 square-root target

The actual kernel (1) is radically different from (2):

- the companion score equality is over the **integers**;
- for one fixed nonzero exact score there are only (M^{o(1)}) actual chord
  lifts;
- the actual companion Cayley labels form a sparse physical set rather than
  the complete (mathbf F_p) row.

The desired (O(n)) norm, if true, must use precisely that sparse
exact-score / true-root geometry.

It cannot be obtained by:

1. replacing exact score equality by score congruence modulo (p);
2. completing the companion Cayley coordinate to (mathbf F_p);
3. applying a standard complete Kummer/Weil estimate;
4. deleting only the tangent-collision diagonal after completion.

The completion erases the arithmetic feature that is supposed to create the
saving.

---

## 6. Correct next operator target

A useful proof must keep the incidence relation
[
oxed{
d_g=d_f-d_equad	ext{over }mathbf Z
}
	ag{10}
]
inside the operator.

Equivalent viable formulations include:

- a sparse Kummer transform on the actual exact-score rows;
- a mixed integer-score / Kummer (TT^*) theorem;
- an inverse theorem showing that failure of the (O(n)) norm forces many
  physical exact-score rows to align on a bounded-degree characteristic-zero
  carrier.

A full finite-field Kummer sheaf completion is the wrong object.

**Main scalar theorem remains OPEN.**
