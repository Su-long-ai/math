# Adversarial verifier — two consecutive full transition labels subpower-decode one actual hollow turn and its central hole state

**Status:** proved a local two-center decoder on the long private branch.

One exact full transition label already has subpower four-root witness fibre. Two consecutive labels, sharing the middle original cycle edge, recover the entire physical L-shaped hollow turn — including the central cross-anchor hole pair and the hard scalar (t) — up to (M^{o(1)}).

This is the correct local label state for the hole pair-state model.

---

## 1. Central hollow turn

Use the original cycle marks
[
d_{2i-1},quad d_{2i},quad d_{2i+1}.
]

They are the three represented corners of the physical (2	imes2) turn with graph anchors
[
X_i, X_{i+1},
qquad
Y_{i-1}, Y_i.
]

The missing fourth corner is
[
eta_i
=
t-X_{i+1}+Y_{i-1}

otin V.
	ag{1}
]

Its actual cross-anchor root pair is
[
oxed{
q_i=(a_{i+1},b_{i-1}).
}
	ag{2}
]

---

## 2. First full label recovers the (Y)-shore pair

The full transition label
[
L_{2i-1}
=
(Delta J,Delta Q,Delta d)
]
connects
[
d_{2i-1}	o d_{2i}.
]

Its cubic coordinate is
[
oxed{
Delta d
=
G_i
=
Y_i-Y_{i-1}.
}
	ag{3}
]

The fixed nonzero full-label theorem gives only
[
M^{o(1)}
]
ordered pairs of complementary witness chords realizing this label.

Moreover the exact shore difference (G_i
e0) has only
[
r(G_i)le M^{o(1)}
]
actual ordered root-pair lifts
[
(b_i,b_{i-1}).
]

Therefore
[
oxed{
L_{2i-1}
Longrightarrow
M^{o(1)}
	ext{ possibilities for }
(b_i,b_{i-1})
	ext{ and the witnesses on }
d_{2i-1},d_{2i}.
}
	ag{4}
]

---

## 3. Second full label recovers the (X)-shore pair

The next label
[
L_{2i}
]
connects
[
d_{2i}	o d_{2i+1}.
]

Its cubic coordinate is
[
oxed{
Delta d
=
-H_i
=
X_i-X_{i+1}.
}
	ag{5}
]

The same fixed full-label / nonzero cubic-difference argument yields
[
oxed{
L_{2i}
Longrightarrow
M^{o(1)}
	ext{ possibilities for }
(a_{i+1},a_i)
	ext{ and the witnesses on }
d_{2i},d_{2i+1}.
}
	ag{6}
]

---

## 4. Shared middle witness edge enforces one physical turn

The two labels are consecutive, so both reconstructions contain the actual complementary witness chord for
[
d_{2i}.
]

Require these two copies to agree.

This is only a consistency filter and does not increase multiplicity.

Consequently the ordered label pair
[
oxed{
Lambda_i:=(L_{2i-1},L_{2i})
}
	ag{7}
]
has at most
[
M^{o(1)}
]
physical realizations of the complete three-edge L-shaped turn.

In particular it determines

- (a_i,a_{i+1});
- (b_{i-1},b_i);
- all three complementary witness pairs;
- the central cross-anchor pair
  [
  q_i=(a_{i+1},b_{i-1})
  ]
  up to (M^{o(1)}).

Thus
[
oxed{
Lambda_i
Longrightarrow
M^{o(1)}
	ext{ central pair states }q_i.
}
	ag{8}
]

---

## 5. The same label pair recovers the exact hard scalar

The reconstructed middle represented edge has
[
d_{2i}
=
t-X_i+Y_i.
]

The two shore pairs supply
[
X_i=P(a_i),
qquad
Y_i=P(b_i).
]

Therefore
[
oxed{
t=d_{2i}+X_i-Y_i.
}
	ag{9}
]

So
[
oxed{
Lambda_i
Longrightarrow
M^{o(1)}
	ext{ possibilities for }(t,q_i,	ext{full hollow turn}).
}
	ag{10}
]

This is cyclically invariant; no distinguished startup position is required.

---

## 6. Weighted label-pair collision theorem

Let (mathcal H) be any family of actual private hollow turns.

Give each turn (T) a nonnegative weight
[
w_Tleeta
]
and put
[
P=sum_Tw_T.
]

Define the exact label-pair mass
[
mu(Lambda)
=
sum_{T:Lambda(T)=Lambda}w_T.
]

By (10), one label-pair cell has at most
[
M^{o(1)}
]
physical turns.

Hence
[
oxed{
|mu|_infty
le
M^{o(1)}eta,
}
	ag{11}
]
and
[
oxed{
sum_Lambdamu(Lambda)^2
le
M^{o(1)}eta P.
}
	ag{12}
]

On a (K)-turn dyadic block,
[
Pasymp Keta,
]
so
[
oxed{
sum_Lambdamu(Lambda)^2
le
M^{o(1)}K^{-1}P^2.
}
	ag{13}
]

This is a genuine two-center characteristic-zero collision gain.

---

## 7. Relation to the hole pair-state source

The label pair (Lambda_i) reads both physical coordinates of the central pair state
[
q_i=(a_{i+1},b_{i-1}).
]

Therefore it is better matched to the principal-free pair-state Hilbert space than a one-sided outgoing/incoming turn label.

However the reverse map
[
q_i	o{Lambda_i}
]
may still have large degree.

So (12) should be used as a weighted occurrence/square-function theorem, not as an unnormalized copy of one hole amplitude into every local turn.

The remaining normalization task is to construct the actual hollow-turn occurrence weights from the original pair-state source with a Bessel bound.

---

## 8. Verifier verdict

**PROVED**
[
oxed{
(L_{2i-1},L_{2i})
Longrightarrow
M^{o(1)}
	ext{ full physical hollow turns and central }(t,q_i).
}
]

Thus local two-center label-pair cells have collision probability (M^{o(1)}/K) on a (K)-atom dyadic turn family.

**LIVE**

Control the occurrence analysis map from the isometric hole pair-state vector into these local turn cells without copying one (q_i) into all of its possible turns.
