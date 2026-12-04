# Adversarial verifier — clean native same-score double-principal C4 exists with nonunit mu cross-ratios and no lambda collisions

**Status:** exact finite-field countermodel on the current native same-score B09 chart. This supersedes the weaker general-modular fixture in
`adversarial-verifier-double-principal-modular-k4-countermodel.md`
for testing the newest C4 principal reductions.

The fixture satisfies simultaneously:

- one consistent modular (K_4) score gradient;
- twelve pairwise distinct root residues;
- every native connector-to-target transition has equal source/target cubic score modulo (p), i.e. the actual (pmid D) chart;
- both root-disjoint opposite B09 holonomies are principal;
- in each principal cell the four native one-chord (lambda)-values are pairwise distinct, so all six side/horizontal/crossed collision lanes are absent;
- both (mu)-cross-ratios are nonunit.

Thus the newest unit-(mu) terminal and the native (mu=rac{4eta}{eta^2-1}) one-variable normal form are correct but do **not** make the generic double-principal lane empty.

This remains a finite-field residue model, not yet an integer hollow-C4 lift.

---

## 1. Field and matching-0 roots

Work over
[
mathbf F_{17},
qquad
P(x)=x^3.
]

Take the matching-0 roots
[
oxed{
(a_0,a_1,a_2,a_3)=(6,11,8,1).
}
	ag{1}
]

Use
[
v_i=P(a_i)-P(a_0).
]
Then
[
oxed{
(v_0,v_1,v_2,v_3)=(0,10,7,6).
}
	ag{2}
]

So the six (K_4) edge-score differences are
[
d_{01}=10,quad
d_{02}=7,quad
d_{03}=6,
]
[
d_{12}=14,quad
d_{13}=13,quad
d_{23}=16
qquad(mod17).
	ag{3}
]

---

## 2. Four target physical edge pairs on exactly the same modular scores

Take
[
oxed{
e_{02}=(10,13),
qquad
e_{13}=(7,16),
}
	ag{4}
]
[
oxed{
e_{03}=(14,4),
qquad
e_{12}=(15,5).
}
	ag{5}
]

Direct evaluation gives
[
P(13)-P(10)=7=d_{02},
]
[
P(16)-P(7)=13=d_{13},
]
[
P(4)-P(14)=6=d_{03},
]
[
P(5)-P(15)=14=d_{12}.
	ag{6}
]

The twelve residues
[
6,11,8,1,10,13,7,16,14,4,15,5
]
are pairwise distinct.

---

## 3. Native connector chords and the same-score condition

The matching-0 connector chords are
[
c_{02}=(a_0,a_2)=(6,8),
]
[
c_{13}=(a_1,a_3)=(11,1),
]
[
c_{03}=(a_0,a_3)=(6,1),
]
[
c_{12}=(a_1,a_2)=(11,8).
]

Their scores are
[
d(c_{02})=7,
qquad
d(c_{13})=13,
]
[
d(c_{03})=6,
qquad
d(c_{12})=14.
	ag{7}
]

Comparing (6)--(7),
[
oxed{
d(e_{ij})=d(c_{ij})
pmod{17}
}
	ag{8}
]
for all four cross edges.

Thus every native transition
[
c_{ij}	o e_{ij}
]
lies on the exact same-score modular chart used when the physical integer increment is divisible by the native prime.

This is the condition missing from the older weaker verifier fixture.

---

## 4. First opposite B09 principal cell

Use
[
(c_{02},e_{02};c_{13},e_{13}).
]

The four native one-chord lambda values are
[
oxed{
(11,3,15,16).
}
	ag{9}
]

They are pairwise distinct.

The literal B09 theta factors in the repository orientation are
[
	heta(c_{02},e_{02})=5,
]
[
	heta(e_{13},c_{13})=15,
]
[
	heta(c_{02},c_{13})=1,
]
[
	heta(e_{13},e_{02})=7.
]

Hence
[
oxed{
mathcal H_{02|13}=1.
}
	ag{10}
]

The four corresponding (mu)-factors entering the cross-ratio are
[
(14,10,9,16),
]
and
[
oxed{
operatorname{CR}_{mu,1}=9
e1.
}
	ag{11}
]

So this principal cell is not in the unit-(mu) / crossed-lambda terminal.

---

## 5. Second opposite B09 principal cell

Use
[
(c_{03},e_{03};c_{12},e_{12}).
]

The four native lambda values are
[
oxed{
(12,3,6,7),
}
	ag{12}
]
again pairwise distinct.

The literal theta factors are
[
(8,5,9,12)
]
in the four holonomy positions, giving
[
oxed{
mathcal H_{03|12}=1.
}
	ag{13}
]

The (mu)-factors are
[
(3,15,13,4),
]
with
[
oxed{
operatorname{CR}_{mu,2}=11
e1.
}
	ag{14}
]

Thus both opposite principal cells survive the full lambda-collision deletion and the unit-(mu) deletion.

---

## 6. Compatibility with the new native mu normal form

For each vertical native transition, source and target scores agree modulo (17), so the main identity
[
mu=rac AB-rac BA
=
rac{4eta}{eta^2-1}
]
applies.

The fixture therefore does not attack that theorem.

Instead it shows that even after every individual native (mu)-value has been reduced to a two-valued normalized center-shift coordinate, the **horizontal (mu)-cross-ratios of the two opposite cells can remain simultaneously nontrivial and principal**.

So local one-variable (mu) compression does not by itself force global crossed-principal sparsity.

---

## 7. What this refutes

On the current same-score native chart, the following shortcut is false:
[
oxed{
egin{array}{c}
	ext{two root-disjoint opposite native B09 cells}\
+	ext{ both principal}\
+	ext{ all six lambda collisions removed}\
+operatorname{CR}_{mu,1},operatorname{CR}_{mu,2}
e1
end{array}
Longrightarrow
	ext{modular impossibility / automatic dimension drop}.
}
]

The two nonunit (mu)-cross-ratios can coexist already over one clean field.

Therefore any successful crossed-principal theorem must use information not present in the bare same-score modular B09 state.

---

## 8. What is still absent

The fixture does not yet impose the characteristic-zero short-C4 data:

- an integer lift with one exact nonzero (t_0) divisible by (17);
- positive/reflected block-pool hollowness;
- the D-free exact labels ((t,ell,ell^+));
- the exact switched levels (t_1,t_2) in the required hard dyads;
- full bank-first positive weight provenance.

These are precisely the remaining possible sources of rigidity.

---

## 9. Correct successor

The generic double-principal branch should now be attacked by intersecting the two nonunit (mu)-cross-ratio equations with at least one of:

1. the exact D-free three-label physical code;
2. the full hollow block-pool/missing-corner constraints;
3. an independent prime or low-height characteristic-zero resultant;
4. the exact normalized-center-shift variables together with the integer curved defects.

A purely one-prime native (lambda/mu) component argument cannot declare the generic branch empty.

---

## 10. Regression

`experiments/adversarial_verifier_double_principal_same_score_mod17.py`
checks the score gradient, same-score native transition identities, twelve-root injectivity, both principal holonomies, pairwise distinct lambda values and both nonunit mu cross-ratios exactly in (mathbf F_{17}).
