# Full-valuation rational Haar gives an exact S4 payment for one true projector integer

**Branch:** `research/global-secant-code-pricing`  
**Status:** proved a fourth-Schatten upper for the complete cleared projector
integer (D+lambda C_1), using a rational circle-Haar character which reads
the full prime valuations. This bypasses the even-valuation obstruction of
quadratic Haar. The scalar positive-to-signed source arrow remains OPEN.

Fix one exact nonzero (t)-roster of true private rows.  Write
[
z(E)=(d_E,ho_E),qquad ho_E=Q_E/d_E,
]
with (d_E
e0).  Fix one global integer projector label (lambda), and put
[
x_lambda(E):=ho_E+lambda d_E.
	ag{1}
]

For an ordered pair (e=(E,F)), the genuine cleared projector integer is
[
oxed{
N_lambda(E,F)
=
Q_Ed_F-Q_Fd_E
+lambda d_Ed_F(d_E-d_F).
}
	ag{2}
]
Exactly,
[
oxed{
N_lambda(E,F)
=
d_Ed_Figl(x_lambda(E)-x_lambda(F)igr).
}
	ag{3}
]

Let (L=M^{o(1)}).

## 1. Full rational Haar character

Use the decomposition
[
mathbb Q^	imes
cong
{pm1}	imesigoplus_{p {m prime}}mathbb Z.
]
Choose independently

- a uniform phase (z_pin S^1) for every rational prime (p);
- a uniform sign (epsilon_{-1}in{pm1}).

Extend multiplicatively to a random character
[
chi:mathbb Q^	imes	o S^1
]
by
[
chi(r)
=
epsilon_{-1}^{1_{r<0}}
prod_p z_p^{v_p(r)}.
	ag{4}
]

Then
[
oxed{
mathbb E_chichi(r)
=
1_{r=1}
}
	ag{5}
]
for every (rinmathbb Q^	imes).

Unlike quadratic Haar, (4) reads the **entire integer valuation**
(v_p(r)).  In particular a genuine projector contact (p^2mid N_lambda)
is not erased.

## 2. Exact projection diagonals are already sparse

For fixed (cinmathbb Q),
[
x_lambda(E)=c
]
is the exact affine line
[
ho=-lambda d+c
]
in the true moment plane.

The established exact line receiver therefore gives
[
oxed{
#{E:x_lambda(E)=c}le L.
}
	ag{6}
]

Consequently, on a (U)-row roster,
[
#{(E,F):x_lambda(E)=x_lambda(F)}
le LU.
	ag{7}
]
Remove these zero-projector edges before applying (chi).  They are already
far below the dense (U^2) scale.

## 3. Rectangle Haar survival is an exact cross-ratio identity

Let
[
K_chi(E,F)
=
a_{EF},
chi!left(x_lambda(E)-x_lambda(F)ight),
qquad |a_{EF}|le A,
	ag{8}
]
on the nonzero-difference edges.

In the fourth Schatten expansion, the character factor on a rectangle
((E_1,E_2;F_1,F_2)) is
[
chi!left(
rac{
(x_1-y_1)(x_2-y_2)
}{
(x_2-y_1)(x_1-y_2)
}
ight),
	ag{9}
]
where
[
x_i=x_lambda(E_i),qquad y_j=x_lambda(F_j).
]

By (5), the Haar expectation survives if and only if
[
(x_1-y_1)(x_2-y_2)
=
(x_2-y_1)(x_1-y_2).
	ag{10}
]
Expanding and cancelling gives the exact factorization
[
oxed{
(x_1-x_2)(y_1-y_2)=0.
}
	ag{11}
]

Thus every surviving rectangle has either
[
x_lambda(E_1)=x_lambda(E_2)
]
or
[
x_lambda(F_1)=x_lambda(F_2).
]

No prime menu, squareclass reduction, or approximate incidence enters this
classification.

## 4. Fourth-Schatten bound

By (6),
[
sum_c
#{E:x_lambda(E)=c}^2
le
L U.
	ag{12}
]

Hence the number of source-diagonal surviving rectangles is at most
[
L Ucdot U^2=L U^3,
]
and the target-diagonal contribution has the same bound. Therefore
[
oxed{
mathbb E_chi
|K_chi|_{S_4}^4
le
2L A^4 U^3.
}
	ag{13}
]

In particular one full-valuation rational Haar assignment satisfies
[
oxed{
|K_chi|_{S_4}
le
L A U^{3/4}.
}
	ag{14}
]

This is the same fourth-moment exponent as the actual-prime-name Haar
theorem, but it uses the complete physical projector value rather than one
selected divisor from it.

Static unit-modulus edge decorations may be inserted in (a_{EF}); they
are bounded only after the Haar expectation has imposed (11).

## 5. The theorem applies directly to the genuine cleared integer

By (3),
[
chi(N_lambda(E,F))
=
chi(d_E)chi(d_F)
chi(x_lambda(E)-x_lambda(F)).
	ag{15}
]

Let
[
D_L(E)=chi(d_E),qquad D_R(F)=chi(d_F).
]
These are diagonal unitaries. Therefore the matrix
[
widetilde K_chi(E,F)
=
a_{EF}chi(N_lambda(E,F))
	ag{16}
]
satisfies
[
widetilde K_chi
=
D_L K_chi D_R,
]
and hence
[
oxed{
|widetilde K_chi|_{S_4}
=
|K_chi|_{S_4}.
}
	ag{17}
]

Thus (13)--(14) are literally a theorem about
[
D+lambda C_1,
]
the same original integer on which the synchronized true projector primes
live.

All prime valuations, including repeated powers, are retained.

## 6. Relation to the even-valuation no-go

The clean fixture in
`projector-even-valuation-squareclass-no-go.md`
has
[
53^2mid N_{15}.
]
Quadratic Haar does not see that selected (53), because its exponent is
even.

The full character (4) sees it as
[
z_{53}^2.
]
Accordingly the new theorem requires no split into odd/even projector
valuations and no prime-square incidence theorem merely to obtain the
upper.

The squarefull-contact problem was an artifact of trying to identify the
actual-name code with a **quadratic** secant squareclass.

## 7. Scope and remaining source obstruction

The result is an auxiliary rational-Haar upper.  The original positive
scalar count does not automatically contain the random character
[
chi(N_lambda(E,F)).
]

So (14) does not close the unrestricted scalar eighth moment.

Its value is that the upper-side observable mismatch is narrower still:

- actual record-dependent prime names are not needed;
- valuation parity is not needed;
- one complete true projector integer already has a genuine
  (U^{-1/4+o(1)}) fourth-Schatten saving;
- all row-only clearing factors are exact unitary gauges.

A successful source/intertwining theorem may therefore target the physical
determinant (N_lambda=D+lambda C_1) itself, rather than its selected
prime packet or its quadratic squareclass.

This is especially natural for the literal B09 line, whose own moving
determinant factors have the same “gap times curvature-difference”
structure.

**Main scalar eighth remains OPEN.**
