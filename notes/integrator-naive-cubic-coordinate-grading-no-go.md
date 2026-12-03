# Integrator no-go — the naive ambient cubic coordinate does not produce a pure 3-step Laurent grading

**Status: PROVED low-order formal countercheck. This only rules out one proposed universal conjugacy; it does not rule out some different normal-form transformation.**

A tempting explanation for the active return orders
[
2,5,8,11,14,17,ldots
]
is to change the ambient unit-germ coordinate by
[
oxed{
Y=Psi_D(W):=(W^3+3DW)^{1/3},
qquad D=D_c.
}
	ag{1}
]
Since
[
rac{dY}{dW}=rac{W^2+D}{Y^2},
]
this removes the distinguished (W^2+D) factor from the linear term of the one-edge B04 unit-branch equation and might suggest that the conjugated germ contains only powers (Y^{-(3k+2)}).

That suggestion is false in general.

## 1. One-edge input

Write the canonical unit branch as
[
F(W)=W+Delta(W)
]
with
[
A_2Delta^3+3A_1WDelta^2+3B(W^2+D)Delta=3K.
	ag{2}
]

The exact Laurent recursion begins
[
d_2=rac KB,qquad d_3=0,qquad d_4=-Drac KB,
]
[
d_5=-A_1rac{K^2}{B^3},qquad
d_6=D^2rac KB,qquad
d_7=3A_1Drac{K^2}{B^3},
]
with the existing repository formulas for (d_8,d_9,d_{10}).

Let
[
widetilde F=Psi_Dcirc FcircPsi_D^{-1}.
]

## 2. Exact transformed low-order coefficients

Using
[
Y^3=W^3+3DW
]
and
[
Y_{m out}^3-Y^3
=
3(W^2+D)Delta+3WDelta^2+Delta^3,
]
formal expansion gives
[
widetilde F(Y)
=
Y+sum_{mge2}widetilde d_mY^{-m},
]
where
[
widetilde d_2=rac KB,
qquad
widetilde d_3=widetilde d_4=0,
]
[
widetilde d_5=-A_1rac{K^2}{B^3},
qquad
widetilde d_6=0,
]
but then
[
oxed{
widetilde d_7
=
-D,rac{K^2(A_1-B)}{B^3},
}
	ag{3}
]
[
oxed{
widetilde d_9
=
D^2,rac{K^2(A_1-B)}{B^3},
}
	ag{4}
]
and
[
oxed{
widetilde d_{10}
=
D,rac{K^3(4A_1^2-2A_1B-A_2B-B^2)}{B^5}.
}
	ag{5}
]

These are generically nonzero.

For example
[
(B,A_1,A_2,K,D)=(2,5,7,3,11)
]
gives
[
widetilde d_7=-297/8,qquad
widetilde d_9=3267/8,qquad
widetilde d_{10}=9207/16.
]

Thus (1) does **not** conjugate the physical unit branch into the pure grading
[
Y+sum_{kge0}a_kY^{-(3k+2)}.
]

## 3. Consequence

Do not infer that the only possible first-difference orders through 17 are
[
2,5,8,11,14,17
]
from the ambient coordinate (1).

The already-proved original-(W) relations
[
c_3=0,quad c_4=-Dc_2,quad c_6=D^2c_2,quad c_7=-3Dc_5
]
remain valid and still prove the low-order restriction
[
m<9Longrightarrow min{2,5,8}.
]

Any extension of this restriction to (mge9) needs a genuine recurrence/composition identity in the original physical germ, not this naive cubic conjugacy.
