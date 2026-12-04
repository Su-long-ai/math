# Parallel B09 principal graph: codegree bound or an exact two-reference carrier

**Status: PROVED principal-population inverse on one genuine ladder cell. The unrestricted scalar eighth remains OPEN.**

This checkpoint continues from

- `notes/integrator-parallel-full-label-common-level-bundles.md`;
- `notes/integrator-parallel-ladder-s4-b09-holonomy.md`;
- `notes/support-parallel-ladder-b09-antisymmetric-kernel.md`;
- `notes/c04-single-character-quotient-holonomy.md`.

The new point is that the principal B09 condition on a parallel ladder cell can be organized as a graph on **physical fixed-level transitions**. Two reference transitions have only (O_P(n)) common physical principal neighbours unless their two holonomy equations share a genuine bounded-degree characteristic-zero surface inside the fixed-level transition threefold.

Consequently, after the canonical subpower local-transition thinning already available on the A2 full-label carrier, the principal graph satisfies a Kővári--Sós--Turán type bound
[
e(G_{m prin})
ll_P M^{o(1)}
left(N^{3/2}n^{1/2}+Night)
]
unless a power-rich exact exceptional carrier is present.

This is a reduction of the **principal population**. It is not yet a signed lower: the nonprincipal ladder mass still has to be inserted in the literal B09 character transform before positivity/Cauchy destroys it.

---

## 1. Fixed-level physical transitions

Work with the depressed cubic
[
P_kappa(X)=X^3+kappa X.
]

A physical chord state is an ordered pair
[
c=(x,y)in A^2
]
on the clean B09 chart, with exact cubic score
[
d(c)=P_kappa(x)-P_kappa(y)
e0.
]

Fix one nonzero exact increment
[
D
e0.
]
Let
[
mathcal E_D
=
{e=(a,b):d(b)-d(a)=D}
]
be any retained physical transition family, with any root-private, endpoint-disjoint, hard-dyad, role, row, or full-label masks already imposed.

For a clean chord pair ((c,d)), put
[
arphi(c,d)=d(c)	heta(c,d),
]
where (	heta=lambda/mu) is the literal one-character B09 quotient. The antisymmetric-kernel theorem gives
[
oxed{arphi(d,c)=-arphi(c,d).}
	ag{1}
]

For
[
e=(a,b),qquad f=(a',b')
]
define the principal-ladder relation
[
oxed{
esim_{m prin} f
iff
arphi(a,b)arphi(a',b')
=
arphi(a,a')arphi(b,b').
}
	ag{2}
]
On a genuine parallel ladder cell this is exactly
[
mathcal H_{m B09}=1.
]

The relation is symmetric: swapping (e,f) changes both cross factors by a minus sign, so their product is unchanged.

---

## 2. Canonical A2 chains may be thinned to distinct local transitions at subpower cost

Fix one cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1})
]
and the canonical selected endpoint-private witness chains used in the parallel full-label theorem. Let
[
K
]
be the number of selected exact full-label words.

At a fixed position (j), the local physical transition is
[
T_j(mathcal C)=(c_j,c_{j+1})
inmathcal E_{D_j}.
]

A fixed physical transition (T_j(mathcal C)) fixes in particular the exact score
[
d(c_j).
]
Since
[
d(c_j)=d(c_0)+p_j,
qquad
p_j=sum_{r<j}D_r,
]
it fixes the initial score (d(c_0)).

The parallel-chain theorem already proves that one fixed initial score supports only
[
M^{o(1)}
]
canonical selected chains for the fixed word (mathbf D). Hence
[
oxed{
max_{einmathcal E_{D_j}}
#{mathcal C:T_j(mathcal C)=e}
le M^{o(1)}.
}
	ag{3}
]

Therefore one may retain one canonical chain for each distinct local transition and obtain a set
[
mathscr V_j
]
of physical transitions with
[
oxed{
N:=|mathscr V_j|
ge M^{-o(1)}K.
}
	ag{4}
]

All other physical data of the chosen chain remain attached as decorations. Equation (4) is only a subpower thinning.

---

## 3. Two reference transitions define three bounded-degree equations in four candidate roots

Fix two distinct reference transitions
[
e_1=(a_1,b_1),qquad
e_2=(a_2,b_2)
]
from (mathscr V_j).

Write a candidate transition as
[
e=(a,b),
qquad
a=(x_1,x_2),quad b=(x_3,x_4).
]

The fixed-level equation is
[
oxed{
L_D(x_1,x_2,x_3,x_4)
=
d(b)-d(a)-D
=
0.
}
	ag{5}
]

For (i=1,2), the principal relation with (e_i) is
[
arphi(a_i,b_i)arphi(a,b)
-
arphi(a_i,a)arphi(b_i,b)
=
0.
	ag{6}
]

Every (arphi) is a fixed bounded-degree rational function of the two physical chord states. Clear the standard B09 denominators in (6). On the clean chart this gives a bounded-degree polynomial
[
F_i(x_1,x_2,x_3,x_4)=0,
qquad
deg F_i=O_P(1),
	ag{7}
]
whose coefficients have polynomial height in the fixed reference roots, (D), and (kappa).

Let
[
mathcal Z(e_1,e_2;D)
]
be the Zariski closure of the clean solutions of
[
L_D=F_1=F_2=0
	ag{8}
]
after removing components contained entirely in the standard zero-phase, zero-score, repeated-root, or denominator hypersurfaces.

Its degree and number of irreducible components are
[
O_P(1).
]

---

## 4. If the common-neighbour variety has dimension at most one, there are only (O_P(n)) physical common neighbours

Assume every live irreducible component of
[
mathcal Z(e_1,e_2;D)
]
has dimension at most one.

A zero-dimensional component contributes only
[
O_P(1)
]
geometric points.

Let (C) be a one-dimensional irreducible component. At least one of the four physical root coordinates
[
x_1,x_2,x_3,x_4
]
is nonconstant on (C). Choose such a coordinate, say (x_r).

Because (C) has bounded degree, for every value (u) the fibre
[
Ccap{x_r=u}
]
contains only (O_P(1)) points unless the coordinate is constant, which it is not. Since an actual physical point has
[
x_rin A,
qquad |A|=n,
]
we get
[
#(Ccap A^4)ll_P n.
]

There are only (O_P(1)) components. Therefore
[
oxed{
#{einmathcal E_D:
esim_{m prin}e_1, esim_{m prin}e_2}
ll_P n.
}
	ag{9}
]

All endpoint-private, root-disjoint and original hard-carrier masks only delete candidates.

---

## 5. The only escape is an exact characteristic-zero surface

If (9) fails at the algebraic level, then
[
mathcal Z(e_1,e_2;D)
]
has a live irreducible component
[
Sigma
]
of dimension at least two.

Thus two distinct principal-holonomy equations share a positive-dimensional divisor inside the exact fixed-level transition threefold.

This is not a modular artefact. The equations were formed from the actual integer reference transitions and the literal B09 rational functions before reduction modulo any auxiliary prime. Hence
[
oxed{
Sigma
	ext{ is a bounded-degree characteristic-zero physical carrier.}
}
	ag{10}
]

Call such a pair
[
(e_1,e_2)
]
**principal-exceptional**.

The conclusion is deliberately structural: this note does not claim every such surface is already paid. It says that a failure of the (O(n)) common-neighbour bound is forced into one exact low-dimensional carrier, rather than an arbitrary diffuse transition family.

---

## 6. Principal graph codegree bound

On the transition-distinct set
[
mathscr V_j,
qquad |mathscr V_j|=N,
]
form the simple graph
[
G_{m prin}
]
whose edge set consists of clean root-disjoint pairs satisfying (2).

Assume first that no pair of vertices is principal-exceptional.

By (9), every pair of distinct reference vertices has at most
[
Lll_P n
]
common neighbours.

Let (m=e(G_{m prin})) and (d(v)) be its degrees. Then
[
sum_vinom{d(v)}2
=
sum_{{u,w}}
|N(u)cap N(w)|
ll_P
nN^2.
	ag{11}
]

Hence
[
sum_v d(v)^2
ll_P nN^2+m.
	ag{12}
]

Cauchy gives
[
rac{(2m)^2}{N}
le
sum_vd(v)^2.
]
Therefore
[
oxed{
m
ll_P
N^{3/2}n^{1/2}+N.
}
	ag{13}
]

Restoring the subpower thinning (4),
[
oxed{
m_{m chains}
ll
M^{o(1)}
left(
K^{3/2}n^{1/2}+K
ight)
}
	ag{14}
]
for the principal chain pairs represented on this cell, unless a principal-exceptional exact carrier occurs.

Equivalently, on a genuinely broad class,
[
oxed{
rac{m_{m chains}}{K^2}
ll
M^{o(1)}
sqrt{rac nK}
+
M^{o(1)}K^{-1}.
}
	ag{15}
]

In particular, if
[
Kge n^{1+eta},
]
then
[
oxed{
rac{m_{m chains}}{K^2}
ll
n^{-eta/2+o(1)}
}
	ag{16}
]
outside the exact exceptional-carrier branch.

---

## 7. Dense principal mass forces a rich exact carrier

The same argument has an inverse form.

Suppose
[
m
]
principal edges occur on (N) transition-distinct vertices. Then
[
sum_vinom{d(v)}2
ge
rac{2m^2}{N}-m.
	ag{17}
]

Hence some pair of reference vertices has at least
[
gg
rac{m^2}{N^3}
	ag{18}
]
common neighbours, once (mgg N).

If
[
m
gg_P
N^{3/2}n^{1/2},
	ag{19}
]
the common-neighbour count in (18) exceeds the (O_P(n)) bound of Section 4. Therefore that reference pair is principal-exceptional and its exact carrier (Sigma) contains a polynomially rich physical subfamily.

Thus:
[
oxed{
	ext{super-KST principal population}
Longrightarrow
	ext{rich bounded-degree exact two-reference carrier}.
}
	ag{20}
]

This is exactly the type of arithmetic inverse alternative sought in the current centered A1/A2 frontier.

---

## 8. Relation to the top A2 carrier

At the top dyad, the low-support sector is already target-scale. Every surviving three-transition word satisfies
[
Kgg nM^{o(1)}
]
in the sense of the current support-threshold checkpoint and produces almost all root-disjoint parallel chain pairs after the previously paid conflict term.

Apply the present theorem at any one of its three genuine ladder cells.

The principal B09 population has only two possible explanations:

1. **generic branch**
   [
   m_{m prin}
   ll
   M^{o(1)}
   K^{3/2}n^{1/2};
   ]
2. **inverse branch:** two actual fixed-(D) transitions force a rich exact bounded-degree principal carrier (Sigma).

For support with fixed polynomial slack
[
Kge n^{1+eta},
]
the generic branch makes almost every parallel pair nonprincipal by (16).

At the exact threshold (K=n^{1+o(1)}), (15) by itself is not yet the full missing (n^{-1}). The carrier alternative remains the important output there.

---

## 9. Why this is stronger than the old rooted (O(n)) holonomy theorem

C04 already proves:

> after fixing two source chords and one target chord, the fourth target chord in a principal one-character rectangle has (O(n)) choices.

The parallel-ladder problem could not cite that statement directly because one of the two source chords is itself part of the unread second transition.

The present argument fixes **two whole reference transitions** instead. Their two principal equations are imposed simultaneously on the unread fixed-(D) transition. This converts the moving-source difficulty into a codegree problem:
[
	ext{two reference transitions}
longrightarrow
O(n)	ext{ common neighbours}
]
unless an exact common surface appears.

So the new result attacks the source-pair aggregation gap rather than reproving the old target fibre.

---

## 10. Scope and next step

This note does **not** say
[
mathcal H_{m B09}
e1
]
automatically contributes a scalar lower in a nonprincipal character. That step still has to retain the literal character before the positive pair count is collapsed.

The lawful successor is now sharper:

* on the generic branch, insert the sparse principal graph (13)--(16) into the existing one-character / centered two-position Hilbert ledger and quantify the nonprincipal character energy;
* on the inverse branch, classify or pay the exact carrier (Sigma), now simultaneously carrying the inherited high-(R) clique, holes, and eight-gap divisor separation.

No claim of scalar-eighth closure is made.


---

## 11. Projection refinement of the exceptional surface

The exceptional branch in Section 5 can be narrowed further before any new
arithmetic input is used.

Let
[
pi_{m src}:Sigma	o mathbb A^2,qquad
(a,b)mapsto a,
]
and
[
pi_{m tgt}:Sigma	o mathbb A^2,qquad
(a,b)mapsto b
]
be the two physical chord projections.

Suppose first that
[
dim overline{pi_{m src}(Sigma)}le1.
]
The image is a bounded-degree characteristic-zero curve (or a finite set) in
the source chord plane. Exactly as in Section 4, it contains only
[
O_P(n)
]
actual source chords from (A^2).

For each actual source chord (a), the fixed-level equation
[
d(b)=d(a)+D,qquad D
e0,
]
puts (b) on one prescribed nonzero binary cubic-difference row. The standard
divisor theorem gives only
[
M^{o(1)}
]
actual target chords on that row. Therefore
[
oxed{
dim pi_{m src}(Sigma)le1
Longrightarrow
#(Sigmacap (A^2	imes A^2))
ll M^{o(1)}n.
}
	ag{21}
]

The same argument with the roles reversed gives
[
oxed{
dim pi_{m tgt}(Sigma)le1
Longrightarrow
#(Sigmacap (A^2	imes A^2))
ll M^{o(1)}n.
}
	ag{22}
]

Hence neither one-sided low-dimensional projection can support the missing
one-power population.

The only genuinely unpayable exceptional branch is therefore
[
oxed{
dim overline{pi_{m src}(Sigma)}
=
dim overline{pi_{m tgt}(Sigma)}
=2.
}
	ag{23}
]

If (dimSigma=2), both projections are then generically finite, with degree
(O_P(1)). Thus after deleting bounded branch loci, (Sigma) is a
**two-way bounded-degree algebraic correspondence**
[
alongleftrightarrow b
]
between physical chord states satisfying the exact score translation
[
oxed{d(b)=d(a)+D.}
	ag{24}
]

It simultaneously lies in the two principal-holonomy divisors determined by
the fixed references (e_1,e_2).

If a live component of dimension (3) occurs, then one of the cleared
principal equations vanishes on an entire component of the fixed-level
threefold. This is an even stronger universal-degeneracy branch and should be
audited separately; it is not part of the generic correspondence case.

So the inverse branch from (20) may be sharpened to:

[
oxed{
	ext{super-KST principal population}
Longrightarrow
egin{cases}
	ext{already-paid }M^{o(1)}n	ext{ one-sided carrier},\
	ext{or}\
	ext{two-way dominant exact B09 correspondence},\
	ext{or}\
	ext{universal fixed-level holonomy degeneracy}.
end{cases}
}
	ag{25}
]

The first alternative is at the desired local one-power scale. The last two
are the only new algebraic objects that still require classification.


---

## 12. Universal fixed-level holonomy degeneracy is impossible on the clean chart

The dimension-(3) escape left open in Section 11 can be removed.

Fix one clean reference transition
[
e_i=(a_i,b_i)inmathcal E_D,
qquad
d(b_i)-d(a_i)=D,
]
and write
[
w_i=arphi(a_i,b_i)
e0.
]

Its principal equation for a candidate
[
e=(a,b)inmathcal E_D
]
is
[
H_i(a,b)
=
w_iarphi(a,b)
-
arphi(a_i,a)arphi(b_i,b)
=
0.
	ag{26}
]

Suppose (H_i) vanished identically on a full component of the fixed-level
threefold
[
d(b)-d(a)=D.
]

Specialize the candidate source chord to
[
a=a_i.
]
Then the fixed-level equation becomes
[
d(b)=d(a_i)+D=d(b_i),
]
while antisymmetry gives
[
arphi(a_i,a_i)=0.
]
Hence (26) reduces to
[
oxed{
H_i(a_i,b)
=
w_iarphi(a_i,b).
}
	ag{27}
]

It remains only to note that (arphi(a_i,b)) is not identically zero on
the target score curve
[
d(b)=d(b_i).
]

Write the reference source chord as
[
a_i=(x,y),
qquad
j=x-y,
qquad
q=Q_kappa(x,y),
]
so
[
g=d(a_i)=jq
e0.
]
For a variable target chord
[
b=(z,w),
qquad
k=z-w,
qquad
r=Q_kappa(z,w),
]
put
[
h=d(b)=kr=d(b_i)
e0.
]

The numerator of (arphi(a_i,b)) is the determinant
[
N(a_i,b)=jr-kq.
]
On the fixed target score row (kr=h),
[
N(a_i,b)
=
rac{j^2h-k^2g}{jk}.
	ag{28}
]

If this vanished identically on the whole score curve, then the ordinary gap
(k) would have to satisfy
[
k^2=rac{j^2h}{g}
	ag{29}
]
identically. Equation (29) allows at most two gap values, whereas the
nonzero cubic score curve
[
P_kappa(z)-P_kappa(w)=h
]
is a genuine one-dimensional algebraic curve and its gap (z-w) is not
constant. Therefore (N(a_i,b)), and hence (arphi(a_i,b)), is not
identically zero.

Thus (H_i) is not identically zero on the fixed-level threefold. In
particular the simultaneous system with two reference holonomies cannot have
a live three-dimensional component.

So the exceptional branch in (25) sharpens to
[
oxed{
	ext{super-KST principal population}
Longrightarrow
egin{cases}
	ext{already-paid }M^{o(1)}n	ext{ one-sided carrier},\
	ext{or}\
	ext{a two-way dominant, dimension-2 exact B09 correspondence}.
end{cases}
}
	ag{30}
]

There is no universal fixed-(D) holonomy-degenerate branch on the clean
nonzero-score B09 chart.


---

## 13. In a fixed-power top-dyad excess, the support automatically has polynomial slack

The top-dyad support threshold should be combined with the principal graph at
the **contradiction scale**, not merely at the bare target scale.

At
[
Uasymp n^2,qquad d=U/nasymp n,
]
the startup target is
[
n^3d^3asymp n^6.
]

Suppose a contradiction branch carries a fixed-power excess
[
mathfrak S_{m top}
ge
n^{6+delta-o(1)}
	ag{31}
]
for some fixed (delta>0).

There are at most
[
n^5
]
physical cubic increment words
[
mathbf D=(D_0,D_1,D_2).
]
For one word, the canonical startup count is at most
[
M^{o(1)}K(mathbf D),
]
where (K(mathbf D)) is its exact full-label support.

Therefore all words with
[
K(mathbf D)le n^{1+delta/2}
]
contribute together at most
[
M^{o(1)}n^5n^{1+delta/2}
=
n^{6+delta/2+o(1)},
	ag{32}
]
which is power-smaller than (31).

Hence a fixed positive fraction of any (delta)-excess must lie on words
satisfying
[
oxed{
K(mathbf D)
ge
n^{1+delta/2-o(1)}.
}
	ag{33}
]

Apply the principal graph theorem to such a word.  Outside the exact
two-way-correspondence branch,
[
rac{m_{m prin}}{K^2}
ll
M^{o(1)}sqrt{rac nK}
le
oxed{
n^{-delta/4+o(1)}.
}
	ag{34}
]

Thus the generic B09-principal population on every excess-carrying top word
has a genuine fixed-power deficit.

This is the scale relevant to the usual contradiction scheme for
[
E_8(P,A)ll M^arepsilon n^5.
]
One does **not** need a uniform full (n^{-1}) principal-graph saving at the
bare threshold (Kasymp n) in order to rule out a fixed (n^delta)
excess.

What remains before claiming closure is proof order / normalization:
the (n^{-delta/4}) pair deficit must be inserted into the literal
one-character centered Hilbert/TT* ledger before positive synthesis.  The
combinatorial principal population itself is now power-small on the generic
excess branch.

Therefore the top-dyad inverse has sharpened to
[
oxed{
delta	ext{-excess}
Longrightarrow
egin{cases}
	ext{generic principal mass has }n^{-delta/4+o(1)}	ext{ deficit},\
	ext{or}\
	ext{a rich two-way dominant exact B09 correspondence occurs}.
end{cases}
}
	ag{35}
]


---

## 14. The two-way exceptional surface is a rank-one B09 correspondence

The remaining dimension-(2), two-way dominant branch has an additional exact
factorization which is useful for arithmetic classification.

Let the two reference transitions be
[
e_i=(a_i,b_i),qquad i=1,2,
]
and put
[
w_i=arphi(a_i,b_i)
e0.
]
On their common principal-neighbour locus a candidate transition
[
e=(a,b)
]
satisfies
[
oxed{
w_iarphi(a,b)
=
arphi(a_i,a)arphi(b_i,b),
qquad i=1,2.
}
	ag{36}
]

Assume we are on the only unpayable projection branch from Section 11, so
both source and target projections are two-dimensional. In particular the two
reference source chords are distinct and the two reference target chords are
distinct; if, say, (a_1=a_2), dividing the two equations in (36) would
force one bounded-degree equation in (b) alone, making the target projection
one-dimensional and hence already paid by (22). The same argument applies to
(b_1=b_2).

Define the one-chord rational functions
[
U(a)
=
rac{arphi(a_1,a)}{arphi(a_2,a)},
qquad
V(b)
=
rac{arphi(b_1,b)}{arphi(b_2,b)}.
	ag{37}
]
The rooted one-character nonconstancy theorem implies that both (U) and
(V) are nonconstant on the clean chord plane: replacing (arphi) by
(d(	ext{source})	heta) changes the old quotient only by a nonzero
reference-dependent constant.

Dividing the two equations in (36) gives the **separable product law**
[
oxed{
U(a)V(b)=rac{w_1}{w_2}.
}
	ag{38}
]

Moreover either equation in (36) gives the rank-one factorization
[
oxed{
arphi(a,b)
=
rac{arphi(a_1,a)arphi(b_1,b)}{w_1}
=
rac{arphi(a_2,a)arphi(b_2,b)}{w_2}.
}
	ag{39}
]

Thus every dangerous exceptional component is contained in the exact
characteristic-zero system
[
oxed{
egin{cases}
d(b)-d(a)=D,\
U(a)V(b)=w_1/w_2,\
arphi(a,b)=arphi(a_1,a)arphi(b_1,b)/w_1.
end{cases}
}
	ag{40}
]
The first two equations already define a generically two-way finite
bounded-degree correspondence.  The third says that the genuinely nonlinear
antisymmetric B09 kernel becomes **rank one on that correspondence**.

This is much more rigid than an unspecified algebraic surface.

### Consequence for the inverse branch

The super-KST alternative (35) may now be sharpened to
[
oxed{
delta	ext{-excess}
Longrightarrow
egin{cases}
	ext{generic B09-principal pair density }
le n^{-delta/4+o(1)},\
	ext{or}\
	ext{a rich exact score-shifting correspondence on which }
arphi	ext{ factorizes rank one}.
end{cases}
}
	ag{41}
]

The second branch is the only algebraic object that still needs to survive
the inherited full-support holes, high-(R) clique and eight-gap
outside-mask divisor separation.

No claim is made here that every rank-one correspondence is impossible.
Equation (40) is the exact normal form to use for that classification.
