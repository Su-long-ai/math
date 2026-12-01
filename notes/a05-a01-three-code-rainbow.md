# A05 — the canonical family is also rainbow in the A01 modular three-code

**Status.** This adds the exact A01 harmonic coordinates to the canonical A05 obstruction.  It does not by itself remove the (gamma=0) Fourier mode of A01.

Keep one good first prime (p=p_0), one exact nonzero level (t=t_0), and the canonical colored family (mathcal E).

For a record
[
r=(x,y,z,w),
]
write the A01 pair vertices
[
U=(x,w),qquad V=(y,z),
]
and the modular three-code
[
C=T(U)=T(V),qquad
mathcal A=Phi(U),qquad
mathcal B=Phi(V)
pmod p,
]
where
[
T(u,v)=P(u)+P(v),
qquad
Phi(u,v)=3a(u^2+v^2)+2b(u+v).
]

The root core has (P(A)mod p) injective and
[
p=n^{2-o(1)},qquad M/p=n^{o(1)}.
]

## 1. A fixed modular (C)-bucket has only (M^{o(1)}n) records

Fix (Cinmathbf F_p).

For each first endpoint (xin A), injectivity of (P(A)mod p) leaves at most one residue choice for (w) satisfying
[
P(x)+P(w)equiv Cpmod p.
]
Since the actual physical interval has length (M=p,n^{o(1)}), the harmless height multiplicity is subpower.  Thus there are
[
M^{o(1)}n
]
possible outer pair vertices (U).

Once (U) is fixed, the exact scalar level fixes the exact inner pair-score sum:
[
T(V)=T(U)-t_0.
]
The binary same-sign cubic sum fibre is (M^{o(1)}).

Therefore
[
oxed{
m_C:=#{rinmathcal E:C(r)=C}
ll M^eta n.
} 	ag{1}
]

## 2. Fixed (mathcal A) or (mathcal B) also has only (M^{o(1)}n) records

Fix (mathcal Ainmathbf F_p).  Choose (xin A).  The congruence
[
Phi(x,w)=mathcal A
]
is quadratic in (wmod p), hence has at most two residue solutions outside the fixed bad-prime constants.  The physical height (M/p=n^{o(1)}) again gives only a subpower number of actual lifts.

So the number of possible outer pair vertices (U) is
[
O(M^eta n).
]
For each (U), the exact level again fixes (T(V)=T(U)-t_0), and the binary pair-sum fibre is divisor-sized.  Hence
[
oxed{m_{mathcal A}ll M^eta n.} 	ag{2}
]
The inner coordinate is symmetric:
[
oxed{m_{mathcal B}ll M^eta n.} 	ag{3}
]

These estimates are compatible with A01's stronger absolute fibre bound
[
m_{C,mathcal A,mathcal B}le36.
]

## 3. Add the three code buckets to the conflict graph

For any one of
[
Zin{C,mathcal A,mathcal B},
]
(1)--(3) give
[
sum_zm_Z(z)^2
le
(max_zm_Z(z))m
ll M^eta nm. 	ag{4}
]

Thus equal-(C), equal-(mathcal A), and equal-(mathcal B) pairs may be added to the canonical conflict graph without changing its (M^{o(1)}nm) scale.

After Caro--Wei/Turán, the same canonical extraction still has
[
oxed{
|mathcal M|ge M^{-o(1)}m/n
ge n^{delta/2-o(1)}.
} 	ag{5}
]

For distinct (r,r'inmathcal M), the following coordinates are all pairwise different:
[
oxed{
C, mathcal A, mathcal B, 
g, j, j', h, 
A, B, C_{m prod}, R, Omega.
} 	ag{6}
]
Here (C_{m prod}) denotes the A07 same-sign product coordinate, to distinguish it from the A01 modular pair-sum potential (C).

## 4. Strategic meaning

A01's remaining dual-hyperbola obstruction is **not** caused by a single large bucket in any one of the three-code coordinates.  A fixed-power counterexample necessarily contains a polynomial physical family that is cross-bucket in every single coordinate of the true modular code.

This does not kill the Fourier mode constant in (C): distinct (C)-values can still sum coherently at (gamma=0).  It does rule out any successor that tries to pay the obstruction by a positive bucket-size estimate in (C,mathcal A), or (mathcal B) separately.

The remaining gain must be genuinely signed across these distinct buckets, exactly as A01's affine-center / dual-hyperbola formulation predicts.
