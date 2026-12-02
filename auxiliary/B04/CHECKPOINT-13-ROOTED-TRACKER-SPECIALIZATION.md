# B04 checkpoint 13 — the six C4 closing curves pass the rooted integer tracker on the exact full-rainbow witness

**Status: the rooted-component alternative is impossible for every nonzero closing-shape polynomial; all six concrete checkpoint-07 closing curves now give irreducible exact rooted trackers of degree at most 48.**

This continues checkpoints 11–12. It is an exact characteristic-zero calculation, not a finite-field replacement for the integer level.

## 1. The apparent rooted-component branch is impossible in general

Keep the notation of checkpoint 12:
[
E_x(J,R,y)=0,qquad
alpha=J/R,quad L=(x-J-y)/R,quad R
e0,
]
and let (F(alpha,L)) be any nonzero polynomial. Put
[
K_x(J,R,y)=R^dF(J/R,(x-J-y)/R),qquad d=deg F.
]

The map from the irreducible surface (E_x=0) to the shape plane ((alpha,L)) is dominant. Indeed, after setting (J=alpha R) and (y=x-(alpha+L)R), the exact level equation becomes
[
egin{aligned}
Phi(R;alpha,L)={}&P(x-(alpha+L-1)R)-P(x-(alpha+L)R)\
&-P(x)+P(x-alpha R)+t=0.
end{aligned}
]
For (P(X)=aX^3+bX^2+cX+d_0), this is
[
egin{aligned}
Phi={}&t+(1-alpha)P'(x)R\
&+(3ax+b)(alpha^2-2(alpha+L)+1)R^2\
&+a(3(alpha+L)^2-3(alpha+L)+1-alpha^3)R^3.
end{aligned}
]
The constant term is the fixed nonzero exact level (t), and the cubic coefficient is not the zero polynomial (its (L^2)-coefficient is (3a
e0)). For generic ((alpha,L)), (Phi) is therefore a nonconstant polynomial with nonzero constant term, and has a nonzero root over the algebraic closure. Thus the shape map is dominant.

Consequently, if (E_x) divided (K_x) in (mathbb Q(J,R)[y]), then (F) would vanish on a dense subset of the shape plane, forcing (F=0), a contradiction. **The resonant rooted-component alternative in checkpoint 12 never occurs for a nonzero closing factor.** Every closing factor produces a nonzero rooted resultant; only the three tracker specialization tests remain.

## 2. Root the fully A05-rainbow checkpoint-07 closing edge at its opposite chord

Fix the first three edges
[
(12,32,6,15),quad(12,36,26,19),quad(28,36,31,34)
]
from checkpoint 07, in ((D,C,A,B)) notation. The six closing factors are
[
operatorname{Res}(q_1,q_4), 
operatorname{Res}(q_3,q_4),operatorname{Res}(Pi_{13},q_4),operatorname{Res}(q_1,Pi_{24}),operatorname{Res}(q_3,Pi_{24}),operatorname{Res}(Pi_{13},Pi_{24}).
]

For the closing edge, root at (x=C=32), not (A=10). Take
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
3Ry^2+3R^2y+R(R^2+1)-G_C(J)=0.
]
The physical closing edge has ((J,R,y)=(4,-19,29)), so both gaps are nonzero. Its transformed shape is
[
alpha_C=J/R=-4/19,qquad L_C=(32-J-y)/R=1/19.
]
This is the endpoint interchange ((alpha,L)mapsto(1/alpha,-L/alpha)), with denominator cleared by multiplying by (alpha_C^d).

## 3. Exact boundary specialization and tracker certificates

For each denominator-cleared closing factor (F), let (d=deg F), transform it to
[
F_C(alpha_C,L_C)=alpha_C^dF(1/alpha_C,-L_C/alpha_C),
]
and put
[
K=R^dF_C(J/R,(32-J-y)/R).
]
Write (Kmod E_C=uy+v), and let (m=deg_yK). The exact resultant is
[
H(J,R)=(3R)^{m-1}
left(3Rv^2-3R^2uv+igl(R(R^2+1)-G_C(J)igr)u^2ight).
]
Remove its exact (R)-content (R^m), obtaining the primitive tracker (H_{m prim}).

The boundary calculation is particularly simple. Set (R=s^2, y=Y/s). Then
[
E_C(s^2,Y/s)longrightarrow 3Y^2-G_C(J).
]
The leading boundary polynomial (K_0(J,Y)) is even in (Y), say (K_0(J,Y)=Q_F(J,Y^2)). Define
[
q_F(J)=Q_F(J,G_C(J)/3).
]
The exact specialization is
[
H_{m prim}(J,0)=3^m q_F(J)^2.
]
All six trackers are irreducible over (mathbb Q); their (R=0) specializations are nonzero, and (G_C
mid q_F). The latter is certified modulo 101. In the table, remainders are listed as coefficients of (1,J,J^2), respectively.

| Closing factor (F) | (d) | (m=R)-content exponent | (deg H_{m prim}) | (q_Fmod G_Cpmod{101}) |
|---|---:|---:|---:|---|
| (operatorname{Res}(q_1,q_4)) | 6 | 4 | 12 | ((99,80,66)) |
| (operatorname{Res}(q_3,q_4)) | 6 | 4 | 12 | ((95,38,97)) |
| (operatorname{Res}(Pi_{13},q_4)) | 12 | 8 | 24 | ((40,96,27)) |
| (operatorname{Res}(q_1,Pi_{24})) | 12 | 8 | 24 | ((25,60,80)) |
| (operatorname{Res}(q_3,Pi_{24})) | 12 | 8 | 24 | ((68,42,56)) |
| (operatorname{Res}(Pi_{13},Pi_{24})) | 24 | 16 | 48 | ((13,77,66)) |

The cubic (G_C) is irreducible modulo 29, hence irreducible over (mathbb Q). Each displayed nonzero remainder modulo 101 therefore proves (G_C
mid q_F), and hence (G_C
mid H_{m prim}(J,0)). The tracker is nonvertical because it has positive (J)-degree. Thus all three hypotheses of the rooted integer tracker are verified for every one of the six curves.

**Consequence for this fixed three-edge prefix:** each of the six nontrivial multiplier-resonance closing curves contributes only (M^{o(1)}) actual closing records at the chosen physical root (C=32). This is a genuine exact integer tracker, not a congruence-only curve.

## 4. Scope and next step

This closes the rooted-component and specialization checks for the fully A05-rainbow checkpoint-07 prefix. It does **not** yet count exceptional cycles across a growing selector cell: the six curves depend on the three-edge prefix, and the early-resonant prefix resultants from checkpoint 11 still need their own aggregate count.

Next: pull the six boundary remainders (q_Fmod G_C) back to the three prefix records, identify the proper algebraic bad-prefix locus, and count it using the actual two-increment path code. In parallel, bound the three early-resonant prefix classes. Keep exact (t,T,eta), integer (Omega), and the original row normalization.
