# Adversarial verifier — cycle abundance and edge-disjoint packing do not control the closed-word copy norm

**Audited main:** `4418ba3a2e3d6f830a0d343fede223d1ae922b37`.

**Status:** sharp combinatorial countermodel to any shortcut from “many physical cycles / an edge-disjoint packing retaining mass” to a subpower closed-word copy map. The copy-map gate isolated by main is genuine.

## 1. Naive closed-word incidence lift

Let (G=(X,Y,E)) be a simple bipartite graph and let (Pi_{2k}(e)) be the family of simple (2k)-cycles containing edge (e).

The incidence lift
[
Jf=(f_e)_{(e,C):,CinPi_{2k}(e)}
]
satisfies exactly
[
oxed{
|J|^2
=
max_{ein E}|Pi_{2k}(e)|.
}
	ag{1}
]

Thus what matters is **cycle load per physical edge**, not the number of edges covered by some packing.

## 2. Complete bipartite sharp model

Take
[
G=K_{d,d}.
]

Fix an edge
[
e=(x_0,y_0).
]

A simple (2k)-cycle through (e) is obtained by choosing

- (k-1) additional vertices of (X);
- (k-1) additional vertices of (Y);
- an ordering of the chosen vertices around the cycle.

Up to a constant depending only on (k),
[
oxed{
|Pi_{2k}(e)|
asymp_k d^{2k-2}.
}
	ag{2}
]

Hence
[
oxed{
|J|
asymp_k d^{k-1}.
}
	ag{3}
]

For polynomial graph degree (d=n^eta), the copy norm is a genuine positive power
[
n^{eta(k-1)}.
]

## 3. An edge-disjoint cycle packing can coexist with the huge copy load

The same (K_{d,d}) contains (asymp d^2) edges and admits packings of edge-disjoint bounded cycles covering a positive fraction of them.

So both statements can hold simultaneously:

[
oxed{
	ext{almost all edge mass lies on some edge-disjoint cycles}
}
]
and
[
oxed{
max_e|Pi_{2k}(e)|asymp d^{2k-2}.
}
]

The first does not imply the second is small.

This is exactly why the row-normalized weighted cycle extraction does not solve the closed-word copy-map gate.

## 4. Equal row weights do not help

Give every edge the same positive weight (w), or put all edges in one dyadic reciprocal-row block.

The weighted incidence lift
[
J_w f(e,C)=sqrt w,f(e)
]
still has
[
|J_w|^2
=
wmax_e|Pi_{2k}(e)|.
]

After factoring out the same physical edge weight on the source state, the relative copy loss is still (2).

So dyadic row normalization and mass-preserving cycle extraction do not control prefix replication.

## 5. The canonical degree-normalized incidence lift is an isometry

Let
[
L_e=|Pi_{2k}(e)|.
]

Define
[
oxed{
(J_{m norm}f)(e,C)
=
rac{f(e)}{sqrt{L_e}}
qquad(CinPi_{2k}(e)),
}
	ag{4}
]
with zero output when (L_e=0).

Then
[
egin{aligned}
|J_{m norm}f|_2^2
&=
sum_e
sum_{C
i e}
rac{|f(e)|^2}{L_e}\
&=
sum_{e:L_e>0}|f(e)|^2.
end{aligned}
]

Hence
[
oxed{
|J_{m norm}|=1.
}
	ag{5}
]

This is the unique obvious no-loss normalization of the raw incidence copy.

## 6. But normalization charges the cycle source exactly where the copy was large

A cycle (C) receives incidence factors
[
prod_{ein C}L_e^{-1/2}
]
if all of its edge copies are normalized independently.

In the regular model (K_{d,d}),
[
L_easymp d^{2k-2}
]
for every edge, so one (2k)-cycle is downweighted by
[
oxed{
d^{-2k(k-1)}.
}
	ag{6}
]

The number of (2k)-cycles is only
[
asymp_k d^{2k}.
]

Thus the raw combinatorial abundance does not compensate the full product of copy normalizations; the normalized cycle moment is a completely different quantity.

Even if a particular operator needs only one distinguished-edge copy factor, (4) still costs
[
L_e^{-1/2}asymp d^{-(k-1)}
]
on that edge—the exact reciprocal of the copy norm (3).

So there is no free normalization trick:
[
oxed{
	ext{make }J	ext{ isometric}
Longleftrightarrow
	ext{pay the prefix load in the coefficients}.
}
]

## 7. Correct theorem target

A successful closure must prove more than cycle abundance. It needs one of:

### A. Physical low-load prefix family
A non-target-dependent family (Pi_*(e)) carrying enough of the original weighted cycle moment and satisfying
[
sup_esum_{piinPi_*(e)}|a_{e,pi}|^2=M^{o(1)}.
]

### B. Trace formulation
Never copy one edge into prefix states. Keep all cycle edges as separate operator factors and apply the B09/all-(delta) contractions cyclically.

### C. Load-energy inverse
If (L_e) is polynomially large on significant original row mass, prove that this high closed-word codegree forces an already-paid characteristic-zero / rooted-book / multi-center carrier.

## 8. Verdict

**FALSE SHORTCUT**
[
	ext{weighted edge-disjoint cycle packing}
Longrightarrow
|J|=M^{o(1)}.
]

**SHARP REASON**
[
|J|^2=max_e|Pi(e)|
]
and dense graphs may have polynomially many cycles through every edge even while admitting excellent edge-disjoint packings.

The copy-map P0 in main is therefore a genuine remaining theorem, not bookkeeping.
