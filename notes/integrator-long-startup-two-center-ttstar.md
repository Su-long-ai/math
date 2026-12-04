# Main integrator — exact two-center TT* for the long-necklace startup

**Status: PROVED reduction / sufficient correlation theorem. The unrestricted scalar eighth and the startup estimate remain OPEN.**

Let
[
d:=U/n,
qquad
mathcal T_U={t:R_tasymp U}
]
be the retained hard dyad, and work on the almost-regular endpoint-private carrier used in
`notes/support-general-private-necklace-startup-one-power-gap.md`.

That note isolates the sole remaining long-necklace target
[
mathfrak S_U
ll M^{o(1)}n^3d^3.
	ag{1}
]

The present checkpoint performs the genuinely two-center (TT^*) before any
positive one-center collapse.

The key result is the exact reduction
[
oxed{
mathfrak S_U^2
ll
M^{o(1)}
n^5d^3
sum_{t,t'inmathcal T_U}R_{t'-t}.
}
	ag{2}
]

Consequently the single hard-level/chord correlation bound
[
oxed{
sum_{t,t'inmathcal T_U}R_{t'-t}
ll
M^{o(1)},n d^3
}
	ag{3}
]
would prove the required startup theorem (1), and therefore close every fixed
long-necklace length through the already-proved propagation theorem.

Equation (3) is not asserted here.  It is a precise two-center arithmetic target,
and it is strictly earlier in proof order than the one-center graph estimate
which loses the factor (n).

---

## 1. Exact six-mark normal form of one startup

Write the true four-edge shore path as
[
X_0-Y_0-X_1-Y_1-X_2
]
with
[
X_i=P(a_i),qquad Y_j=P(b_j).
]

Put
[
H_0=X_1-X_0,qquad
G_1=Y_1-Y_0,qquad
H_1=X_2-X_1,
]
and use the cubic increment word
[
D_0=-H_0,qquad
D_1=G_1,qquad
D_2=-H_1.
	ag{4}
]

If
[
d_0:=t-X_0+Y_0,
]
the four represented edge marks are exactly
[
oxed{
d_0,quad
d_0+D_0,quad
d_0+D_0+D_1,quad
d_0+D_0+D_1+D_2.
}
	ag{5}
]

The two nonconsecutive cross cells of the induced path are
[
X_0Y_1,qquad X_2Y_0.
]
Their marks are
[
oxed{
d_0+D_1,qquad
d_0+D_0+D_2,
}
	ag{6}
]
and full-support inducedness says both are absent from (V).

Thus, for a fixed actual shore path, the allowed base marks form the exact
four-in/two-out set
[
mathcal D_pi
=
left{
d:
egin{array}{l}
d, d+D_0, d+D_0+D_1, d+D_0+D_1+D_2in V,\
d+D_1, d+D_0+D_2
otin V
end{array}
ight}.
	ag{7}
]

Endpoint-private witness conditions only thin (7).

---

## 2. Base mark and exact hard level are the same free coordinate

For the fixed physical path (pi), (X_0,Y_0) are fixed and
[
oxed{
t=d_0+X_0-Y_0.
}
	ag{8}
]

Hence (d_0leftrightarrow t) is an exact integer bijection.

Moreover once (t) and the five shore roots are fixed, all four numerical marks
in (5) are fixed.  The canonical-witness convention in the startup reduction
then selects at most one startup object (and the nonzero cubic score fibres have
only (M^{o(1)}) alternative physical lifts if one restores all witnesses).

Define
[
K_pi
=
#{tinmathcal T_U:pi	ext{ is a retained true startup path at }t}.
	ag{9}
]

Up to the fixed/subpower role bookkeeping,
[
oxed{
mathfrak S_U
=
sum_pi K_pi,
}
	ag{10}
]
where (pi) ranges over actual ordered five-root shore paths.  There are at
most
[
oxed{n^5}
	ag{11}
]
such paths.

This is the exact place where the single-layer graph proof pays the extra
starting-root factor.

---

## 3. Squaring before forgetting the second level

By Cauchy in the actual shore-path index,
[
mathfrak S_U^2
le
n^5sum_pi K_pi^2.
	ag{12}
]

Expand the square:
[
sum_pi K_pi^2
=
sum_{t,t'inmathcal T_U}
N_4(t,t'),
	ag{13}
]
where (N_4(t,t')) is the number of actual ordered five-root shore paths which
are retained four-edge startup paths at **both** exact levels (t) and (t').

The holes and endpoint-private witness restrictions are retained in (N_4), but
may be dropped for an upper bound.

For (t
e t'), put
[
Delta=t'-t.
]

Let
[
Gamma_{t,t'}
=
Gamma_tcapGamma_{t'}
]
be the physical bipartite intersection graph on the retained root carrier:
an anchor pair ((x,y)) is an edge only if the corresponding cross mark is
represented at both levels.

Every path counted by (N_4(t,t')) is a four-edge path in
(Gamma_{t,t'}).

---

## 4. One common edge is bounded by the original scalar weight (R_Delta)

For an anchor edge ((x,y)), write
[
c=t-P(x)+P(y).
]
At the second level its mark is
[
c+Delta=t'-P(x)+P(y).
]

Thus the number (m(t,t')) of common physical anchor edges is at most
[
m(t,t')
le
sum_c
r(t-c),1_V(c),1_V(c+Delta).
	ag{14}
]

Here (r(t-c)) is exactly the number of actual ordered anchor root pairs
((x,y)) with
[
P(x)-P(y)=t-c.
]

For every nonzero cubic difference,
[
r(s)le L=M^{o(1)}.
	ag{15}
]

Also
[
sum_c1_V(c)1_V(c+Delta)
le
sum_c r(c)r(c+Delta)
=
R_Delta
	ag{16}
]
(up to the harmless orientation convention).

Therefore
[
oxed{
m(t,t')
le
M^{o(1)}R_{t'-t}.
}
	ag{17}
]

This uses the **original** scalar autocorrelation.  No surrogate graph degree
has been introduced.

For (t=t'), the same bound may be replaced by the ordinary one-level edge
count; the diagonal contribution is harmless in (2) after the standard
(R_0)/distinct-role split, or may simply be included by defining the
right-hand side with the corresponding diagonal mass.

---

## 5. Four-edge common paths

The intersection graph is a subgraph of each retained almost-regular layer.
Hence its maximum degree is at most
[
M^{o(1)}d.
	ag{18}
]

A graph with (m) edges and maximum degree (D) has at most (O(mD^3))
oriented four-edge paths.  Therefore
[
N_4(t,t')
ll
M^{o(1)}
R_{t'-t}d^3.
	ag{19}
]

Summing (19) in (13),
[
oxed{
sum_pi K_pi^2
ll
M^{o(1)}
d^3
sum_{t,t'inmathcal T_U}R_{t'-t}.
}
	ag{20}
]

Combining (12) and (20) proves (2).

---

## 6. The exact hard-level/chord correlation

Define
[
oxed{
mathcal C_U
:=
sum_{t,t'inmathcal T_U}R_{t'-t}.
}
	ag{21}
]

Since
[
R_Delta=sum_s r(s)r(s-Delta),
]
one has the exact positive convolution identity
[
oxed{
mathcal C_U
=
sum_s
left(
sum_{tinmathcal T_U}r(s-t)
ight)^2.
}
	ag{22}
]

Thus (mathcal C_U) is a genuine shifted-sixth / hard-level--chord
correlation.  It is **not** the old one-center degree count.

Substituting (3) into (2) gives
[
mathfrak S_U^2
ll
M^{o(1)}
n^5d^3cdot nd^3
=
M^{o(1)}n^6d^6,
]
hence
[
oxed{
mathfrak S_U
ll
M^{o(1)}n^3d^3,
}
]
exactly the A2 startup target.

---

## 7. Why a generic sixth-moment shortcut is not claimed

Equation (22) resembles a shifted cubic sixth moment.  The repository already
records that a sharp arbitrary-set shifted sixth bound is itself difficult and
cannot simply be assumed.

So (3) should not be advertised as an already-known consequence of generic
cubic restriction.

The useful new information is its **restricted provenance**:

* both outer summation variables (t,t') lie in the same original hard
  (R_tasymp U) dyad;
* the common path is endpoint-private and induced;
* its three cubic increments are rainbow on the long branch;
* the two corresponding witness chains produce the genuine common-level
  S4 ladders from
  `notes/integrator-parallel-ladder-s4-b09-holonomy.md`.

Any proof of (3) may exploit those extra facts.  Dropping them reduces the
problem to a much stronger generic shifted-sixth estimate.

---

## 8. Failure of (3) gives a precise inverse target

If
[
mathcal C_U
gg
M^{o(1)}nd^3,
]
then the positive convolution in (22) is large.

This yields an exact alternative successor:

1. **spectral/two-center route:** retain the pair ((t,t')) and the
   common-level ladder at (Delta=t'-t), and use the nonlinear B09/Kummer
   holonomy before Cauchy;
2. **additive inverse route:** dyadically localize the values of
   [
   F_U(s):=sum_{tinmathcal T_U}r(s-t)
   ]
   and extract a structured hard-level/chord convolution carrier;
3. **characteristic-zero route:** use the full transition labels and the two
   genuine holes to show that a large fibre of (F_U) lies on an already-paid
   bounded-degree carrier.

What is no longer necessary is another abstract path-count estimate: (2)
locates the missing (n^{-1}) entirely in the arithmetic correlation
(mathcal C_U).

**Main scalar theorem remains OPEN.**
