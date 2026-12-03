# C05 checkpoint 01 — paired B09 phases have a two-axis normalized-row normal form

**Status: PROVED exact paired-phase normal form + rooted two-axis fibre. Scalar eighth remains OPEN.**

Issue: #26  
Branch: `research/c05-interface-integration`.

The current C05 target is to retain a genuinely signed coordinate before the
row-normalized endpoint/fan sum is scalarized.  The newest C01 obstruction
shows that one crossed B09 cofactor phase is insufficient: after the change
of variables (r=g/j^2), its complete kernel contains an exact all-ones
gap-scale factor.

This note identifies the symmetric obstruction for the second B09 phase and,
more importantly, the correct *joint* state of the two phases.

For one B09 nonzero-level four-root transition, define four normalized row
ratios
[
r=rac{g}{j^2},qquad
s=rac{g-delta}{(j')^2},qquad
u=rac{ho}{k^2},qquad
v=rac{ho+delta}{(k')^2}.
]
Then
[
oxed{
lambda=rac{j'}j,rac{s-r}{r},
qquad
mu=rac{k'}k,rac{v-u}{u}.
}
]
Thus each phase separately is a one-dimensional difference character with a
gap-scale rank-one direction, but the paired character has nonseparable core
[
oxed{
chi(s-r),overline{chi(v-u)}.
}
]
All remaining factors are diagonal units after the source corner
((r,u,j,k)) and target corner ((s,v,j',k')) are retained.

There is also a physical rigidity statement tailored to this joint state.
For fixed conic residue (delta), fixed physical anchor (x), and fixed
((r,u)), there are at most (12) geometric residue records
((x,y,z,w)).  The reverse statement with fixed (w,(s,v),delta) also has
fibre at most (12).

This is the first exact two-axis state that kills the *simultaneous* free
gap-scale direction at a fixed physical anchor.  It is not yet a global
closure, because ((r,u)) is a corner/transition label rather than an
original row-vertex label.  A vertex-to-corner analysis map is still needed,
and its norm must not be assumed from the bounded corner fibre.

## 1. B09 notation

Let
[
P(X)=a_3X^3+a_2X^2+a_1X+a_0,qquad p>3,quad p
mid a_3,
]
and
[
Q(A,B)=a_3(A^2+AB+B^2)+a_2(A+B)+a_1,
]
so
[
P(A)-P(B)=(A-B)Q(A,B).
]

For pairwise distinct residues (x,y,z,w), put
[
g=P(x)-P(y),qquad g-delta=P(z)-P(w),
]
[
ho=P(z)-P(x),qquad ho+delta=P(w)-P(y),
]
and assume the four row values and the four chord gaps below are nonzero:
[
j=x-y,qquad j'=z-w,qquad
k=z-x,qquad k'=w-y.
]

B09's paired cofactor phases are
[
lambda
=rac j{j'}left(1-racdelta gight)-rac{j'}j,
]
[
mu
=rac k{k'}left(1+racdeltahoight)-rac{k'}k.
]

## 2. First phase: normalized original-row difference

Define
[
r=rac g{j^2},
qquad
s=rac{g-delta}{(j')^2}.
]
Since (g-delta=s(j')^2) and (g=rj^2),
[
egin{aligned}
lambda
&=rac j{j'}rac{g-delta}{g}-rac{j'}j\
&=rac{(g-delta)j^2-g(j')^2}{g j j'}\
&=rac{j^2(j')^2(s-r)}{rj^3j'}.
end{aligned}
]
Hence
[
oxed{
lambda=rac{j'}j,rac{s-r}{r}.
}
	ag{1}
]

For a nonprincipal multiplicative character, the nonseparable part of
(chi(lambda)) is therefore (chi(s-r)).  This is exactly C01's
one-phase rank-one normal form.

## 3. Second phase has the same rank-one structure

Now define the crossed normalized rows
[
u=racho{k^2},
qquad
v=rac{ho+delta}{(k')^2}.
]
Then
[
egin{aligned}
mu
&=rac k{k'}rac{ho+delta}{ho}-rac{k'}k\
&=rac{(ho+delta)k^2-ho(k')^2}{ho k k'}\
&=rac{k^2(k')^2(v-u)}{uk^3k'}.
end{aligned}
]
Thus
[
oxed{
mu=rac{k'}k,rac{v-u}{u}.
}
	ag{2}
]

So replacing (lambda) by (mu) cannot solve the problem: (mu)
also sees only a normalized-row difference and is blind to the crossed
absolute gap scales once (u,v) are fixed.

The second exact coherent invariant is
[
oxed{
u=rac{P(z)-P(x)}{(z-x)^2}
=rac{Q(z,x)}{z-x}.
}
	ag{3}
]

## 4. Joint character normal form

For the paired character used in B09,
[
chi(lambda)overline{chi(mu)}
=chi(lambda/mu).
]
By (1)--(2),
[
oxed{
rac{lambda}{mu}
=
rac{j'k}{jk'},
rac ur,
rac{s-r}{v-u}.
}
	ag{4}
]

Therefore
[
oxed{
chi(lambda)overline{chi(mu)}
=
A_{m src}(r,u,j,k),
B_{m tgt}(j',k'),
chi(s-r)overline{chi(v-u)},
}
	ag{5}
]
where one may take
[
A_{m src}
=overline{chi(j)}chi(k)overline{chi(r)}chi(u),
qquad
B_{m tgt}
=chi(j')overline{chi(k')}.
]

Thus after diagonal unitary conjugation the paired phase has the genuine
two-dimensional difference kernel
[
oxed{
K_{chi}igl((r,u),(s,v)igr)
=
chi(s-r)overline{chi(v-u)}.
}
	ag{6}
]

On the *complete* normalized-row plane this is the tensor product of a
Paley convolution and its conjugate, so its unnormalized complete operator
norm is (p), not the ((p-1)sqrt p) norm of the one-phase
(lambda)-operator with its free gap-scale factor.

This complete-plane observation is only a spectral benchmark.  The physical
support is sparse and must not be completed without a support argument.

## 5. Rooted two-axis physical fibre

The useful new physical fact is that the two normalized ratios on one
corner are jointly rigid once the conic residue and the shared physical
anchor are retained.

Fix
[
x,qquad r,qquad u,qquad delta.
]

The equation for (y) is
[
Q(x,y)=r(x-y).
	ag{7}
]
Because (a_3
e0), (7) is a genuine quadratic polynomial in (y).
Therefore it has at most two geometric solutions.

Independently, (z) obeys
[
Q(z,x)=u(z-x),
	ag{8}
]
again a genuine quadratic, hence at most two choices.

Once (x,y,z) are fixed, put
[
g=P(x)-P(y).
]
The definition
[
delta=g-igl(P(z)-P(w)igr)
]
forces
[
oxed{
P(w)=P(z)-P(x)+P(y)+delta.
}
	ag{9}
]
This is a cubic equation in (w), hence at most three geometric roots.

Consequently
[
oxed{
#{(y,z,w):
(x,y,z,w)	ext{ has fixed }(x,r,u,delta)}
le2cdot2cdot3=12.
}
	ag{10}
]

Every endpoint-distinctness, p-unit, A02-code, exact-lift, or row restriction
only decreases this fibre.

The reverse statement is identical.  Fix
[
w,qquad s,qquad v,qquaddelta.
]
The equations
[
Q(z,w)=s(z-w),
qquad
Q(w,y)=v(w-y)
]
give at most two (z)'s and two (y)'s; then
[
P(x)=P(y)+P(z)-P(w)+delta
]
gives at most three (x)'s.  Hence
[
oxed{
#{(x,y,z):
(x,y,z,w)	ext{ has fixed }(w,s,v,delta)}
le12.
}
	ag{11}
]

On the standard first-prime physical root core, the usual residue-to-root
lifting convention changes these constants by at most (M^{o(1)}).

## 6. What this removes

The one-phase obstruction had a literal all-ones factor in the original
gap scale after (r,s) were fixed.

The second phase has the analogous crossed all-ones factor after (u,v)
are fixed.

Equations (10)--(11) show that the two free gap scales cannot survive
*simultaneously at one fixed physical anchor and fixed conic residue*.
The joint state
[
oxed{
(x;r,u;delta)
quadleftrightarrowquad
(w;s,v;delta)
}
	ag{12}
]
has bounded physical transition fibre on both sides.

This is compatible with B09's existing bounded phase-line colouring but
uses a different invariant: it exposes exactly which two normalized row
coordinates the paired phases are diagonalizing.

## 7. Typing warning: bounded corner fibre is not yet a vertex Bessel theorem

The state (12) is a **corner/transition state**.  In particular
[
u=rac{P(z)-P(x)}{(z-x)^2}
]
depends on a crossed endpoint of the same physical transition.

Therefore (10) must not be misused as follows:

> bounded physical fibre of ((x,r,u,delta))  
> (Rightarrow) the original endpoint coefficient can be copied into all
> ((r,u))-states with bounded (ell^2) norm.

That implication needs an explicit analysis/synthesis map.  It is the same
vertex-versus-edge distinction that invalidated the naive C01
Mellin-to-(J) direct-sum factorization.

What (10) *does* justify is any argument in which the physical transition
has already been expanded and the corner state is retained as an edge
coordinate.  It also gives a sharp target for a future vertex-anchored
square function.

## 8. Interface with the C05 symplectic target

C05's current main-line target is the matched-area identity
[
K=t/p=det(L_0,L_1)
]
for canonical B03 lift segments, with either cofactor phase or first lift
retained before absolute values.

The paired B09 normal form supplies a compatible signed alternative:

- (r) is the original-row normalized cofactor coordinate;
- (u) is its crossed companion;
- the two characters form a two-dimensional difference kernel;
- fixed physical anchor plus ((r,u,delta)) has constant fibre.

Thus a valid C05 bridge may keep either

1. the canonical symplectic pair ((L_0,L_1)) plus one B01 coordinate; or
2. the paired normalized-row state ((r,u)) plus the physical anchor.

Both avoid the false one-phase collapse.

The next task is to construct a **vertex-anchored analysis map** into one of
these two states with the original (1/(N_gN_h)) weights and prove its
square-function norm.  If this cannot be done at subpower cost, the exact
replication degree of that map is the next obstruction to classify.

No global `STATUS.md` or `HANDOFF.md` edit is made.
