# C02 checkpoint 20 — no-go for a naive Cartesian-wedge to fixed-\((p,t)\) A05 root-path conversion

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED interface obstruction. Scalar eighth remains open.

C04 checkpoint 12 produces a genuine row-normalized Cartesian wedge
\[
s-r-u
\]
of same-\(t\) four-root records, with
\[
s\cap r=\varnothing,
\qquad
u\cap r=\varnothing.
\]
It proposes a role-switching step into a root-private A05 physical path.

There is an exact obstruction that must be respected:

> Any re-pairing performed **inside each four-root record separately**
> preserves the record's four-root support.  Since the Cartesian atom
> requires endpoint-disjoint records, such re-pairings cannot make the
> middle record and either outer record share a physical graph root.
> Therefore they cannot become adjacent edges of an A05 root graph.

The only existing switch that actually mixes roots from two different
records is the A04/B09 crossed transition.  That switch can create
shared-middle-root geometry, but it changes the exact transition level and
the original first prime is generically not a divisor of that crossed
level.

Thus the desired conversion cannot be obtained by silently identifying the
C04 Cartesian wedge with an A05 fixed-\((p,t)\) path.

## 1. The C04 wedge is endpoint-disjoint record geometry

Fix one genuine cell
\[
(p,t),\qquad t\ne0.
\]
A record is a four-root object
\[
r=(x,y,x',y')
\]
with exact level
\[
P(x)-P(y)-P(x')+P(y')=t.
\]

C04 checkpoint 12 produces wedges
\[
s-r-u
\]
in the **record-pair graph**, where each atom is an endpoint-disjoint pair:
\[
\boxed{
V(r)\cap V(s)=\varnothing,
\qquad
V(r)\cap V(u)=\varnothing.
}
\tag{1}
\]

The common object is the whole middle record \(r\), not one shared physical
root.

## 2. Internal re-pairing cannot create physical-root adjacency

Let
\[
\Pi(r)
\]
be any deterministic or finitely multivalued choice of an A05 graph edge
formed from two physical roots of the record \(r\).  This includes:
- the native A05 graph pair;
- any role permutation;
- the alternate A01/B09 perfect matching **inside the same record**;
- any finite choice among the three perfect matchings of its four roots.

Always
\[
V(\Pi(r))\subseteq V(r).
\tag{2}
\]

Therefore (1) implies
\[
V(\Pi(r))\cap V(\Pi(s))=\varnothing,
\qquad
V(\Pi(r))\cap V(\Pi(u))=\varnothing.
\tag{3}
\]

But consecutive edges of a physical A05 root path must share one graph
root.  Hence
\[
\boxed{
\Pi(s),\Pi(r),\Pi(u)
\text{ cannot form a consecutive physical root path.}
}
\tag{4}
\]

This is purely set-theoretic.  No arithmetic thinning can repair it while
the three graph edges are required to remain supported inside their
respective original records.

## 3. B09 alternate A01 pairing preserves the obstruction

For an eight-root covariance atom with original records
\[
r=(x,y,x',y'),
\qquad
s=(u,v,u',v'),
\]
B09 checkpoint 11 uses
\[
\widehat U_0=(x,y'),
\qquad
\widehat V_0=(y,x'),
\]
\[
\widehat U_1=(u',v),
\qquad
\widehat V_1=(v',u).
\tag{5}
\]

The first two pairs use only roots of \(r\); the second two use only roots
of \(s\).  They recover exact levels
\[
T(\widehat U_0)-T(\widehat V_0)=t,
\]
\[
T(\widehat U_1)-T(\widehat V_1)=-t,
\tag{6}
\]
and recover the original first prime \(p\) as a genuine A01 color.

But (5) does not mix the two four-root supports.  Thus for an
endpoint-disjoint atom it still cannot create a shared physical root
between a graph edge coming from \(r\) and one coming from \(s\).

So the exact prime-transport pairing solves a Hilbert/operator problem, not
the physical path-adjacency problem.

## 4. The A04/B09 crossed transition does mix the supports

The crossed B09 transitions are
\[
R_+=(x,y,u,v),
\qquad
R_-=(u',v',x',y').
\tag{7}
\]
These genuinely use roots from both records.

For a Cartesian wedge
\[
s-r-u,
\]
the crossed transition made from \((r,s)\) and the one made from \((r,u)\)
can therefore share roots belonging to \(r\).  This is the correct
mechanism if one wants physical-root adjacency.

However its exact level is
\[
t_+
=
P(x)-P(y)-P(u)+P(v),
\tag{8}
\]
and B09 checkpoint 11 proves on the generic cross-row branch
\[
t_+\equiv g-h\not\equiv0\pmod p.
\tag{9}
\]
Therefore
\[
\boxed{
p\nmid t_+
}
\tag{10}
\]
generically.

The opposite crossed transition has level
\[
-t_+,
\]
not the original common level \(t\).

Thus cross-record mixing trades the fixed-\((p,t)\) A01/A05 cell for B09's
opposite nonzero crossed levels.

## 5. Exact dichotomy

The existing maps therefore give:

### Keep the original exact level and prime color
Use the internal alternate pairing (5).

Then
\[
\text{exact }\pm t\text{ and genuine }p
\]
are retained, but endpoint-disjoint records remain root-disjoint and do
not form an A05 root path.

### Create shared-root physical adjacency
Use the crossed transitions (7).

Then roots from the common middle record can be shared across the two wedge
atoms, but the exact levels become crossed values
\[
t_+(r,s),\qquad t_+(r,u),
\]
which are generally neither equal to \(t\) nor divisible by the original
first prime.

Hence:
\[
\boxed{
\text{fixed-}(p,t)
+
\text{physical shared-root adjacency}
}
\]
is **not** supplied by the currently proved role switches.

## 6. Consequence for C04 checkpoint 12

C04's row-normalized Cartesian wedge theorem remains valid and useful:
\[
\mathcal P_{\rm cross}
\ge
n^{2+2\eta-o(1)}
\]
in a supercritical cell, with distinct exact C02 codes.

What checkpoint 20 rules out is one overly strong successor:

> “apply the existing alternate pairing independently to each record and
> obtain a same-\((p,t)\) A05 physical path with bounded multiplicity.”

That statement is false for the support reason (3).

Any valid bridge must instead do one of the following:

1. work directly on the Cartesian record graph, without invoking B04's
   physical-root path voltage;
2. use cross-record transitions and explicitly track their **new exact
   crossed levels** and the fact that \(p\) is only a B09 modulus there;
3. construct a genuinely new multi-record re-pairing that restores a common
   exact level after cross-record gluing;
4. extract a different multi-edge invariant native to the Cartesian wedge.

## 7. A useful refinement with exact switching frequencies

The crossed level in (8) is an exact score difference between one chord of
the center record and one chord of the outer record.  Therefore equality of
crossed levels across two wedge arms is an additional exact switching
constraint.

C02 checkpoint 14 already proves that every fixed exact switching frequency
has fourth-scale raw count and row-normalized prime-average norm
\[
\ll
\frac{n^{-4+o(1)}}{GH}.
\]

Thus a proposed bridge that first restricts to equal crossed levels must
pay for that restriction explicitly: a small exact crossed-level menu is
already a paid sector, while a surviving wedge family is forced to be broad
in those crossed levels.

This is consistent with the current corrected frontier, where the survivor
is simultaneously broad in \(J\) and in exact switching frequency.

## 8. Successor

Do **not** force C04's Cartesian wedge into the old fixed-\((p,t)\) A05 path
by an internal role permutation.

The highest-value alternatives are now:

- derive a B04-like non-coboundary invariant directly on a closed word in
  the Cartesian record graph; or
- pass to the genuine B09 crossed transitions, keep their exact
  \(t_+,-t_+\) labels, and prove a multi-level path/cycle theorem in which
  the original \(p\) is carried as a phase modulus rather than falsely as a
  first-prime divisor of the crossed level.

The algebraic local fibres from checkpoints 17--19 remain available on any
branch that returns to a genuine physical A05 fixed-level carrier.

No scalar-eighth closure is claimed.
