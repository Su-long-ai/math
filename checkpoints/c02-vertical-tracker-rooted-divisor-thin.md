# C02 checkpoint — purely vertical B04 tracker factors are rooted-divisor thin

**Status: PROVED local closure of the purely vertical primitive-factor branch.**
The scalar eighth remains open.

This checkpoint consumes successor (1) from the current generic
opposite-anchor B04 tracker reduction.  It is deliberately local: it is
applied after a three-edge prefix and the rooted closing graph vertex are
fixed, exactly where the B04 closing-factor analysis is performed.

## 1. Opposite-anchor rooted coordinates

Use the opposite-chord orientation from B04 checkpoint 14.  For the closing
native edge
[
e=(D,C,A,B)
]
at fixed exact nonzero level (t), root at
[
x=C.
]
Put
[
J=C-D,qquad R=A-B,qquad y=B.
]
The exact edge equation is
[
P(A)-P(B)-P(C)+P(D)=t.
	ag{1}
]

After the first three edges of the C4 prefix are fixed, the closing graph
vertex (C=x) is fixed.  Therefore a prescribed (J) fixes
[
oxed{D=x-J}
	ag{2}
]
exactly.

## 2. Fixed rooted (J) has only (M^{o(1)}) physical completions

With (x) and (J) fixed, (1) becomes
[
P(A)-P(B)
=
t+P(x)-P(x-J)
=:L_{x,J}.
	ag{3}
]

On the retained monotone physical tail, (A
e B) implies
(L_{x,J}
e0).  More generally, if (L_{x,J}=0), the monotone-tail
injectivity gives no endpoint-distinct completion.

For (L_{x,J}
e0), write (d=A-B).  Since
[
P(A)-P(B)=d,P[A,B],
]
the nonzero integer (d) divides a fixed polynomial-height integer
(L_{x,J}).  For each divisor (d), substituting (A=B+d) leaves a
genuine quadratic equation in (B).  Hence
[
oxed{
#{(A,B)in A^2:
P(A)-P(B)=L_{x,J}}
ll_P 	au(|L_{x,J}|)
=M^{o(1)}.
}
	ag{4}
]

Thus, for a fixed rooted physical anchor (x),
[
oxed{
#{	ext{physical closing records with fixed }J}
=M^{o(1)}.
}
	ag{5}
]

This uses the exact integer level, not a congruence.

## 3. Consequence for a purely vertical primitive factor

Let
[
H_{m prim}(J,R)
]
be any primitive opposite-anchor tracker factor obtained from one of the six
B04 closing resonances.  A purely vertical irreducible factor means a
nonconstant factor depending only on (J):
[
f(J)mid H_{m prim}(J,R).
]

The degree of every full tracker is bounded absolutely (at most 120 in the
checkpoint-12 degree ledger, and at most 48 on the current opposite-anchor
normalization).  Therefore
[
f(J)=0
]
has only (O(1)) rational, hence integer, (J)-values.

Combining with (5),
[
oxed{
#{	ext{physical closing records on all purely vertical factors}}
=M^{o(1)}
}
	ag{6}
]
for every fixed three-edge prefix/rooted anchor.

Thus purely vertical factors are strictly easier than the nonvertical
tracker components and need not be fed to the rooted integer tracker at all.

## 4. Compatibility with the current B04 split

The latest generic opposite-anchor coprimality theorem leaves:

1. purely vertical primitive factors;
2. nonvertical generic factors satisfying the rooted coprimality test;
3. four cube-product prefix resonances.

Equation (6) closes item 1 at the exact physical closing-record level.
Item 2 can proceed through the rooted tracker.  The only algebraic
exception family still requiring a new structural argument is item 3.

No row weight is altered: this is a bounded/subpower completion statement
inside one already-selected physical prefix, so any pre-existing
(1/(N_gN_h)) coefficient is carried unchanged.

## 5. Successor

Attack the four prefix-only cube-product loci
[
operatorname{Res}(Pi_{13},q_circ)=0,
]
[
operatorname{Res}(q_1,Pi_{2,circ})=0,qquad
operatorname{Res}(q_3,Pi_{2,circ})=0,
]
[
operatorname{Res}(Pi_{13},Pi_{2,circ})=0,
]
with (q_circ=z^2+z+1).

The next useful question is whether each is already an early-resonance
condition after a cubic-root twist, or whether it is a genuinely new
bounded-degree hypersurface that must be avoided by the B03 turn-code
machinery.
