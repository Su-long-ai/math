# C08 checkpoint 05 — the paired B09 code has one-dimensional ambient fibres

**Status: PROVED no-go for a pointwise ambient-fibre successor.**

The newest main integrator theorem
`9c6b6a24a3ed0a01a1971033382647035964d579`
correctly moves the original row weights into a vertex-attached cofactor
Mellin square function and then proposes the paired B09 kernel as the next
signed object.

This checkpoint checks the most tempting interpretation of its successor:
that retaining both B09 phases might make the coherent normalized-gap ratio
[
r=rac{g}{j^2}
]
have only subpower point fibres.

That statement is false in the ambient algebraic geometry, even on the
fully generic nonzero-level/nonzero-phase chart.

The paired phases can still be useful as an **operator/trace** mechanism on
the sparse physical root set.  They cannot be justified by an ambient
bounded-fibre theorem.

## 1. Normalize every directed chord by one scalar invariant

For the depressed cubic
[
P_kappa(X)=X^3+kappa X
]
define, for (a
e b),
[
oxed{
R(a,b)
=
rac{P_kappa(a)-P_kappa(b)}
     {(a-b)^2}
=
rac{a^2+ab+b^2+kappa}{a-b}.
}
	ag{1}
]

For one B09 transition ((x,y,z,w)), use
[
j=x-y,qquad j'=z-w,qquad
k=z-x,qquad k'=w-y,
]
and
[
g=P(x)-P(y),qquad
g-delta=P(z)-P(w),
]
[
ho=P(z)-P(x),qquad
ho+delta=P(w)-P(y).
]

Put
[
r=R(x,y)=g/j^2,qquad
s=R(z,w)=(g-delta)/(j')^2,
]
and on the crossed matching
[
r_	imes=R(z,x)=ho/k^2,qquad
s_	imes=R(w,y)=(ho+delta)/(k')^2.
]

Then the two B09 phase ratios have the exact forms
[
oxed{
lambda
=
rac{j'}{j},
rac{s-r}{r},
}
	ag{2}
]
[
oxed{
mu
=
rac{k'}{k},
rac{s_	imes-r_	imes}{r_	imes}.
}
	ag{3}
]

So the first phase is the normalized-(R) difference on the original
perfect matching, while the second phase is the same construction on the
crossed perfect matching.

Equation (2) explains C01's one-phase rank-one obstruction: after
multiplicative gauge factors are removed, the complete kernel sees only
the additive difference (s-r).

Equation (3) shows what the second phase actually adds.  It is transverse
matching information, not a second copy of the same vertex coordinate.

## 2. The two cleared differences are exactly the paired cofactor pieces

Let
[
Q(a,b)=a^2+ab+b^2+kappa.
]
Clearing denominators in the two (R)-differences gives
[
F_1
=
j'Q(x,y)-jQ(z,w)
=
-Omega,
]
[
F_2
=
k'Q(z,x)-kQ(w,y)
=
-Omega^	imes.
]

Direct expansion gives
[
oxed{
F_1+F_2
=
-(x-w)(y-z)(x+w-y-z).
}
	ag{4}
]

This is precisely the B09 paired-cofactor identity
[
Omega+Omega^	imes
=
(x-w)(y-z)(x+w-y-z)
]
for the monic depressed cubic.

Hence on the generic chart
[
x
e w,qquad y
e z,qquad x+w-y-z
e0,
]
the two normalized-(R) differences cannot both vanish.

This is a genuine transversality statement, but it is weaker than bounded
joint fibres.

## 3. Exact rank calculation: the joint code is generically dimension three

Consider
[
Phi:(x,y,z,w)longmapsto(r,lambda,mu)
]
over characteristic zero for
[
P(X)=X^3+X.
]

At the fully generic point
[
(x,y,z,w)=(1,2,3,5),
]
all four roots are distinct and
[
g=-8,qquad
g-delta=-100,qquad
ho=28,qquad
ho+delta=120,
]
so every denominator in the B09 generic chart is nonzero and
[
delta=92
e0.
]

The code values are
[
oxed{
(r,lambda,mu)
=
left(-8,rac{17}{4},rac{19}{14}ight).
}
	ag{5}
]

The Jacobian matrix at this point is
[
DPhi=
egin{pmatrix}
-12 & 3 & 0 & 0\
-41/8 & -61/32 & 19/8 & 5/8\
-347/196 & 8/7 & -19/28 & 5/14
end{pmatrix}.
]
For example, the minor in the first three columns is
[
oxed{
det DPhi_{x,y,z}
=
-rac{9405}{1568}
e0.
}
	ag{6}
]

Therefore
[
operatorname{rank}DPhi=3
]
at a generic point.

Since the source is four-dimensional and the target has dimension three,
the generic fibre of (Phi) is one-dimensional.

Thus no algebraic argument can prove
[
(r,lambda,mu)quadLongrightarrowquad O(1)
	ext{ ambient B09 transitions}.
]

## 4. Finite-field counting gives a growing fibre without geometry machinery

For every sufficiently large good prime, deleting all denominator-zero,
repeated-root, (delta=0), phase-zero, and paired-sum-zero loci removes
only (O(p^3)) points from (mathbf F_p^4).

Hence the fully generic transition set still has
[
asymp p^4
]
ordered quadruples.

But the code
[
(r,lambda,mu)
]
takes at most
[
p^3
]
values.

Pigeonhole therefore gives
[
oxed{
max_{r,lambda,mu}
#Phi^{-1}(r,lambda,mu)
gg p.
}
	ag{7}
]

So a subpower ambient fibre theorem is not merely unproved; it is
impossible.

The regression
[
	exttt{experiments/c08_paired_phase_ambient_fibre.py}
]
(commit `6f80cdb0ad20ce3b8c6f4c5a224b577cfc3c6e04`)
enumerates small primes on the nonzero-(delta), nonzero-(lambda),
nonzero-(mu), nonzero-paired-sum chart and already sees growing maximum
fibres.

## 5. Scope: this does not kill the sparse physical paired-phase route

The actual root set has
[
nasymp p^{1/2},
]
not (p) points in every coordinate.

Thus (7) does **not** imply that an arbitrary physical subset realizes a
linear ambient fibre.

What it does prove is methodological:

> any successful paired-phase theorem must exploit sparse physical
> provenance, row weights, codegree, cycle/trace structure, or cancellation.
> It cannot be a pure algebraic point-fibre theorem for
> ((r,lambda,mu)).

This is consistent with the A08 matching controls and with the repeated
failure of support-spread-only arguments.

## 6. Correct successor after the no-go

The new main row-to-cofactor Mellin square function is exactly the kind of
extra structure that survives this no-go.  It is vertex-anchored and keeps
the reciprocal row gain.

The next useful statement should therefore be an **operator common-neighbor
or fourth-trace theorem**, not another fixed-code count.

A falsifiable form is:

1. move each endpoint into the vertex-attached
   ((P,chi_{m cof})) Hilbert space using main
   `9c6b6a24a3ed0a01a1971033382647035964d579`;
2. retain both crossed B09 phase differences (2)--(3);
3. bound the weighted number/energy of pairs of physical transitions that
   share the same source normalized ratio (r) and the same paired-phase
   output;
4. allow linear matching fibres, but prove that the superlinear reuse needed
   for a counterexample forces a (C_4/	heta) configuration or an
   already-paid alignment.

Equivalently, the target is a sparse physical **codegree theorem** for the
two-matchings (R)-difference map.

The one-dimensional ambient fibre found here is the sharp negative control
that such a theorem must permit.

## 7. Updated C08 ledger

| Arrow | Verdict |
|---|---|
| row-to-cofactor Mellin square function with original row gain | PROVED on main |
| first B09 phase alone removes normalized-gap coherence | FALSE |
| second B09 phase is a transverse crossed-matching (R)-difference | **PROVED HERE** |
| both phase numerators vanish on the generic chart | FALSE by (4) |
| fixed ((r,lambda,mu)) has ambient subpower fibre | **FALSE** |
| paired phases may still control sparse physical superlinear reuse | OPEN |
| correct next object | sparse weighted codegree / fourth trace |

Do not reopen pointwise paired-phase fibre counting after this checkpoint.
