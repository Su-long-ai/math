# C01 checkpoint — hereditary Sidon thinning on the clean critical two-port book

**Status: PROVED combinatorial/physical route-killer. Scalar eighth remains OPEN.**

This checkpoint addresses the current proposed **physical anti-Sidon** successor on the synchronized two-port critical book.

The current repository already supplies two inputs on the clean fixed-center / fixed-boundary carrier:

1. a genuine two-port walk label
   [
   g(omega)=(Z(omega),Q(omega))in
   G:=mathbf F_p	imesmathbf F_p^	imes,
   ]
   with the actual B04 voltage and the actual B09 quotient phase;
2. after the non-live/pole-cancelled lanes are removed on the refined prime pool, one fixed live label has only
   [
   F=M^{o(1)}
   ]
   physical walk realizations for fixed full center and ordered boundary
   (the C01/C07 two-port fibre theorem, including the later pole-cancellation cleanup).

C08's critical-line stability also produces a large fixed-center/fixed-boundary walk book and then splits it into a repeated-root branch or a **clean-core branch**, where no non-core physical root occurs in more than the prescribed threshold number of walks.

The result below shows that on the clean-core branch one cannot hope for a hereditary statement of the form
[
E_G(A)ge |A|^{2+eta}
]
for every polynomial-size physical subbook (A).

In fact a Sidon-scale physical subbook is forced by pure thinning.

---

## 1. Abstract thinning lemma with conflicts

Let (Omega) be a finite family of physical objects and
[
ell:Omega	o G
]
a label map into an arbitrary group (G).

Assume:

- every label fibre has size at most (F);
- (mathcal C) is a conflict graph on (Omega);
- every vertex of (mathcal C) has degree at most (Delta).

Put
[
L=|Omega|.
]

Then after choosing one representative from every nonempty label fibre there is a subfamily
[
Omega_0subsetOmega
]
such that

- the labels (ell(omega)), (omegainOmega_0), are pairwise distinct;
- [
  m:=|Omega_0|ge L/F;
  ]
- the conflict degree on (Omega_0) is still at most (Delta).

Assume further
[
Deltale C_0sqrt m
	ag{1}
]
for one fixed/subpower factor (C_0).

Then there is a conflict-free subfamily
[
AsubsetOmega_0
]
with
[
|A|gg_{C_0}sqrt m
	ag{2}
]
and
[
oxed{
E_G(ell(A))
:=
#{(a,b,c,d)in A^4:
ell(a)ell(b)^{-1}
=
ell(c)ell(d)^{-1}}
ll_{C_0}|A|^2.
}
	ag{3}
]

The constants are absolute once (C_0) is fixed.  If
(C_0=M^{o(1)}), the conclusion becomes
[
|A|ge m^{1/2-o(1)},
qquad
E_G(ell(A))le m^{1+o(1)}
=|A|^{2+o(1)}.
	ag{4}
]

This lemma uses no algebraic model for the labels.

---

## 2. Proof of the thinning lemma

Take a Bernoulli random subset
[
RsubsetOmega_0
]
by selecting every element independently with probability
[
	heta=rac{c}{sqrt m},
	ag{5}
]
where (c>0) is a sufficiently small constant depending only on (C_0).

Then
[
mathbf E|R|=csqrt m.
	ag{6}
]

### Conflict count

The conflict graph has at most
[
rac12mDelta
]
edges.  Hence the expected number (X_{m conf}) of selected conflict edges is
[
mathbf E X_{m conf}
le
	heta^2rac{mDelta}{2}
=
rac{c^2}{2}Delta
le
rac{c^2C_0}{2}sqrt m.
	ag{7}
]

Choosing (c) small enough makes (7) a small fixed fraction of (6).

### Label energy

Because the labels on (Omega_0) are distinct, identify (Omega_0) with a set
[
Ssubset G,
qquad |S|=m.
]

For any group, a multiplicative-difference equation
[
ab^{-1}=cd^{-1}
]
has at most (m^3) ordered solutions in (S^4), since three entries determine the fourth.

Split energy quadruples according to the number of distinct vertices.

- Quadruples using at most two distinct vertices contribute (O(m^2)) before sampling and are selected with probability at most (	heta^2).
- Quadruples using exactly three distinct vertices contribute (O(m^2)) and are selected with probability (	heta^3).
- Quadruples using four distinct vertices contribute at most (m^3) and are selected with probability (	heta^4).

Therefore
[
egin{aligned}
mathbf E E_G(ell(R))
&ll
	heta^2m^2
+	heta^3m^2
+	heta^4m^3\
&ll
c^2m+c^3sqrt m+c^4m\
&ll_c m.
end{aligned}
	ag{8}
]

By Chernoff and Markov, with positive probability all of the following hold simultaneously:

[
|R|ge rac c2sqrt m,
	ag{9}
]

[
X_{m conf}le c^2C_0sqrt m,
	ag{10}
]

[
E_G(ell(R))ll_{C_0}m.
	ag{11}
]

Delete one endpoint from each remaining conflict edge.  The resulting set
(A) is conflict-free.  If (c) was chosen sufficiently small relative to
(C_0), (9)--(10) give
[
|A|gg_{C_0}sqrt m.
]
Deleting vertices cannot increase label energy, so (11) gives
[
E_G(ell(A))
ll_{C_0}m
ll_{C_0}|A|^2.
]

This proves (2)--(3).

---

## 3. Apply the lemma to the genuine critical two-port book

Now return to the actual synchronized physical walk carrier.

Fix:

- one genuine hard exact level;
- one full center record;
- one ordered common graph boundary;
- every standard clean/support/role/provenance restriction.

Let
[
Omega
]
be the resulting retained two-port walk book, and label each walk by the
**actual** joint state
[
ell(omega)
=
(Z(omega),Q(omega))
in
mathbf F_p	imesmathbf F_p^	imes.
	ag{12}
]

No surrogate coordinate is introduced.

The existing two-port algebra gives
[
oxed{
max_{z,q}
#{omegainOmega:
(Z(omega),Q(omega))=(z,q)}
le M^{o(1)}.
}
	ag{13}
]

This is the exact bounded walk-label fibre needed above.

Define the conflict graph by joining two walks whenever they share a
non-core physical root.  The forced center/boundary core is not counted as
a conflict.

If every non-core physical root occurs in at most (R) walks, and every
walk uses at most (d=O(1)) non-core roots, then
[
oxed{
Delta(mathcal C)
le dR.
}
	ag{14}
]

Thus whenever
[
Rle M^{o(1)}sqrt{L/F},
	ag{15}
]
the abstract lemma applies and produces a genuine root-private physical
subbook (A) with
[
oxed{
|A|
ge
(L/F)^{1/2-o(1)}
}
	ag{16}
]
and
[
oxed{
E_G(ell(A))
le
|A|^{2+o(1)}.
}
	ag{17}
]

Every defining exact-level, center, boundary, role, lift and row condition
survives because we only delete walks.

---

## 4. Critical-scale consequence

On the current clean-core critical branch, the large fixed-center /
fixed-boundary book has the square-scale form
[
Lge n^{2-2arepsilon-o(1)}
	ag{18}
]
before the clean-core thinning, while the repeated-root alternative is
triggered at the corresponding square-root scale.  On the complementary
clean-core branch,
[
Rle n^{1-arepsilon+o(1)}.
	ag{19}
]

Together with
[
F=M^{o(1)},
]
we have
[
sqrt{L/F}
ge
n^{1-arepsilon-o(1)},
]
so (15) holds up to the already-allowed subpower factors.

Therefore there is a **fully physical, root-private synchronized two-port
subbook** with
[
oxed{
K:=|A|
ge
n^{1-arepsilon-o(1)}
}
	ag{20}
]
and
[
oxed{
E_G(ell(A))
le
K^{2+o(1)}.
}
	ag{21}
]

This is exactly Sidon-scale relative-label energy.

No finite-field toy set is being inserted after the fact: (A) is obtained
by deleting actual walks from the genuine fixed-level/fixed-center/fixed-
boundary critical book.

---

## 5. What this rules out

Equation (21) rules out the following proposed generic closure statement on
the clean-core branch:

> every polynomial-size physical synchronized two-port book must satisfy
> [
> E_G(A)ge |A|^{2+eta}
> ]
> for one fixed (eta>0).

That cannot hold hereditarily, because the current physical carrier itself
contains a Sidon-scale root-private subbook of the same square-root critical
size.

This strengthens the earlier warnings:

- an abstract Sidon subset of (G) was not enough;
- one fixed physical port being relative-Sidon was not enough;
- here the Sidon-scale set is a **subbook of the actual synchronized
  two-port exact-level physical carrier**.

---

## 6. What remains possible

This does **not** prove that the entire weighted critical book has small
energy.

A successful argument may still use one of the following genuinely stronger
properties:

1. **whole-book weighted anti-Sidon:** prove a lower bound for the original
   full weighted book which is destroyed by arbitrary support thinning;
2. **mass heredity:** prove that every subbook carrying a fixed positive
   fraction of the original reciprocal-row mass has power-large energy;
3. **repeated-root branch:** exploit the alternative where one non-core root
   occurs in power-many walks;
4. **signed operator strictness:** retain the actual shared character /
   voltage before positivity, so that deleting most walks is not an
   admissible extremizing operation.

Thus the correct acceptance gate is no longer a support-only statement about
all physical (K)-leaf books.

It must involve the **original weighted mass or the signed operator**.

---

## 7. Successor

For C01 the highest-value successor is now:

- stay on the full weighted/signed carrier;
- quantify how much reciprocal-row mass can be retained by the Sidon thinning
  above on a dyadic weight block;
- if a fixed-power portion can be retained, the anti-Sidon route is dead even
  in weighted form;
- if not, the failure itself forces a quantitative weight concentration
  (large (J_t), repeated-root load, or a small row menu), which should be
  routed to the already-existing concentration branches.

No global `STATUS.md` or `HANDOFF.md` edit is made.
