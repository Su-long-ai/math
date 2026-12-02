# B04 checkpoint 14 — alternate-anchor rooting escapes the zero-gap resonance

**Status: the checkpoint-13 no-go is correct in its original orientation, but an opposite-chord root removes its obstruction. All six exact C4 closing curves now yield irreducible rooted integer trackers of degree at most 48.**

This continues checkpoints 11–13. The key distinction is between dividing by the actual nonzero physical gap (R), which is legitimate, and dividing by a specialization-only factor (G(J)), which is not.

## 1. General rooted-component alternative is impossible

Keep checkpoint 12's irreducible rooted surface (E_x(J,R,y)=0), and let
[
alpha=J/R,qquad L=(x-J-y)/R,qquad
K_x=R^dF(alpha,L)
]
for any nonzero closing-shape polynomial (F).

The shape map from (E_x=0) is dominant. After substituting (J=alpha R), (y=x-(alpha+L)R), the exact equation becomes
[
egin{aligned}
Phi(R;alpha,L)={}&P(x-(alpha+L-1)R)-P(x-(alpha+L)R)\
&-P(x)+P(x-alpha R)+t=0.
end{aligned}
]
For (P(X)=aX^3+bX^2+cX+d_0),
[
egin{aligned}
Phi={}&t+(1-alpha)P'(x)R\
&+(3ax+b)(alpha^2-2(alpha+L)+1)R^2\
&+a(3(alpha+L)^2-3(alpha+L)+1-alpha^3)R^3.
end{aligned}
]
The constant term is (t
e0), while the cubic coefficient is not identically zero (its (L^2)-coefficient is (3a
e0)). For generic ((alpha,L)), (Phi) is nonconstant and has a nonzero root over the algebraic closure. Hence the shape map is dominant. If (E_xmid K_x), then (F) vanishes on a dense set and must be zero. Thus the resonant rooted-component alternative from checkpoint 12 is impossible for every nonzero (F).

## 2. Why checkpoint 13's no-go does not apply after changing the root

Fix the first three checkpoint-07 edges
[
(12,32,6,15),quad(12,36,26,19),quad(28,36,31,34)
]
in ((D,C,A,B)) notation. The six closing factors are
[
operatorname{Res}(q_1,q_4),operatorname{Res}(q_3,q_4),operatorname{Res}(Pi_{13},q_4),operatorname{Res}(q_1,Pi_{24}),operatorname{Res}(q_3,Pi_{24}),operatorname{Res}(Pi_{13},Pi_{24}).
]

Checkpoint 13 rooted the closing edge at (A=10). There, the zero-gap pullback still has positive degree in the eliminated endpoint, so the full resultant specializes to a power of (G_A(J)). That no-go is correct.

Instead root at the opposite chord endpoint (x=C=32), and use
[
J=C-D,qquad R=A-B,qquad y=B,qquad t_C=-t=34228.
]
Then
[
G_C(J)=P(32)-P(32-J)-34228
=J^3-96J^2+3073J-34228,
]
and
[
E_C=3Ry^2+3R^2y+R(R^2+1)-G_C(J)=0.
]
The physical closing edge has ((J,R,y)=(4,-19,29)), so (R
e0). Its shape is
[
alpha_C=J/R=-4/19,qquad L_C=(32-J-y)/R=1/19.
]

For each closing factor (F) of degree (d), clear the endpoint-interchange denominator by
[
F_C(alpha_C,L_C)=alpha_C^dF(1/alpha_C,-L_C/alpha_C),
quad
K=R^dF_C(J/R,(32-J-y)/R).
]
Now the crucial boundary distinction is
[
deg_y K(J,0,y)=0
]
for all six factors: (K(J,0,y)) is a nonzero constant times (J^d). Thus checkpoint 13's positive-(y)-degree degeneration lemma does not apply. Instead the full resultant has a genuine (R^m) content, where (m=deg_y K). Since (R=A-B
e0) on every endpoint-distinct physical record, removing this exact (R)-content is legitimate.

## 3. Exact rooted tracker certificates

Write (Kmod E_C=uy+v), and let (m=deg_y K). The exact resultant is
[
H(J,R)=(3R)^{m-1}
left(3Rv^2-3R^2uv+igl(R(R^2+1)-G_C(J)igr)u^2ight).
]
After removing the exact (R^m) content, the primitive tracker (H_{m prim}) is irreducible over (mathbb Q).

For the boundary specialization set (R=s^2, y=Y/s). Then
[
E_C(s^2,Y/s)longrightarrow 3Y^2-G_C(J).
]
The leading boundary polynomial (K_0(J,Y)) is even in (Y), say (K_0=Q_F(J,Y^2)). Put (q_F(J)=Q_F(J,G_C(J)/3)). The exact identity is
[
H_{m prim}(J,0)=3^m q_F(J)^2.
]

The cubic (G_C) is irreducible modulo 29, hence irreducible over (mathbb Q). Each (q_Fmod G_C) is nonzero; the following reductions modulo 101 are compact certificates. Coefficients are ordered as (1,J,J^2).

| Closing factor (F) | (d) | (m) and removed (R)-power | (deg H_{m prim}) | (q_Fmod G_Cpmod{101}) |
|---|---:|---:|---:|---|
| (operatorname{Res}(q_1,q_4)) | 6 | 4 | 12 | ((99,80,66)) |
| (operatorname{Res}(q_3,q_4)) | 6 | 4 | 12 | ((95,38,97)) |
| (operatorname{Res}(Pi_{13},q_4)) | 12 | 8 | 24 | ((40,96,27)) |
| (operatorname{Res}(q_1,Pi_{24})) | 12 | 8 | 24 | ((25,60,80)) |
| (operatorname{Res}(q_3,Pi_{24})) | 12 | 8 | 24 | ((68,42,56)) |
| (operatorname{Res}(Pi_{13},Pi_{24})) | 24 | 16 | 48 | ((13,77,66)) |

Therefore (G_C
mid H_{m prim}(J,0)). Each tracker has positive (J)-degree and satisfies all three hypotheses of the rooted integer tracker. Each of the six nontrivial closing curves contributes only (M^{o(1)}) actual closing records at this fixed physical root.

## 4. Scope and successor

This is a valid escape from checkpoint 13, not a contradiction to it: we changed the rooted chord, obtained an exact nonzero physical (R)-factor, and removed only that factor. We did not divide out a (G_C(J))-factor that might vanish on actual records.

The result closes the rooted-component and specialization checks for the fully A05-rainbow checkpoint-07 prefix. It does **not** yet count exceptional cycles across a growing selector cell. The six curves still depend on the three-edge prefix, and the three early-resonant prefix resultants remain to be counted.

Next: pull the six (q_Fmod G_C) coefficients back to the three prefix records, identify the proper algebraic bad-prefix locus, and count it using the actual two-increment path code. In parallel, bound the three early-resonant prefix classes. Keep exact (t,T,eta), integer (Omega), and the original row normalization.
