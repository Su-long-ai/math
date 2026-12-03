# C01 checkpoint — doubly-nonexpanding correspondence graphs force a popular exact lift direction with translation-invariant physical label derivative

**Status: PROVED combinatorial reduction on the synchronized score/label structured branch. Scalar eighth remains OPEN at rigidity of the genuine cubic one-port discrete derivative.**

The current structured branch already gives one physical correspondence graph
on the synchronized exact-\(h\), fixed-p-row CRT strip with all of the
following properties, after fixing an arbitrarily small constant
\(\varepsilon>0\):

1. the graph has
   \[
   K^{2-O(\varepsilon)-o(1)}
   \]
   physical edges;
2. its two endpoint CRT-lift state sets have mutual difference set of size
   \[
   K^{1+O(\varepsilon)+o(1)};
   \]
3. it uses
   \[
   K^{1-O(\varepsilon)-o(1)}
   \]
   genuine critical one-port shifts \(a\);
4. after the C02 canonical-lift refinement, every retained shift \(a\)
   carries
   \[
   K^{1-O(\varepsilon)-o(1)}
   \]
   edges with one fixed canonical lift translation
   \[
   v_a=(\Delta\rho_a,\Delta L_a);
   \]
5. one fixed lift vector supports at most
   \[
   K^{\varepsilon+o(1)}
   \]
   retained shift colours.

This checkpoint shows that such a graph automatically contains a much more
rigid object.

There is one **nonzero exact canonical lift direction**
\[
\boxed{d_*}
\]
and a family of
\[
\boxed{K^{1-O(\varepsilon)-o(1)}}
\]
critical shifts \(a\), using
\[
\boxed{K^{1-O(\varepsilon)-o(1)}}
\]
distinct exact translations \(v_a\), such that for every retained \(a\)
there are
\[
\boxed{K^{1-O(\varepsilon)-o(1)}}
\]
root-private four-record CRT parallelograms
\[
x,\quad x+d_*,\quad x+v_a,\quad x+d_*+v_a
\]
inside the physical strip and, on every one of them,
\[
\boxed{
\partial_{d_*}F_{e_0}(x)
=
\partial_{d_*}F_f(x+v_a).
}
\tag{1}
\]

Here
\[
F_e(s)\in G_q=\mathbf F_q\times\mathbf F_q^\times
\]
is the genuine physical one-port label of outer record \(s\) against center
state \(e\), and
\[
\partial_dF(x):=F(x+d)F(x)^{-1}.
\]

Thus both existential variables from the preceding inverse disappear:

- the critical edge shift \(a\) cancels;
- the popular edge translation \(v_a\) becomes an ordinary translation of
  the evaluation point.

The structured branch is therefore reduced to a concrete physical
**discrete-derivative rigidity** question:

> can the genuine cubic one-port map have the same nonzero exact-lift
> derivative on \(K^{1-o(1)}\) translated copies of a
> \(K^{1-o(1)}\)-point base set?

A fixed-power negative answer closes this branch.  A positive answer must
produce an exact algebraic symmetry/carrier of the cubic map.

---

## 1. The retained coloured translation graph

Let
\[
\Gamma(s)=(\rho_s,L_s)
\]
be the canonical CRT lift state of a strip record:
\[
S_s=\rho_s+pqL_s.
\]

Use the synchronized graph from the current C01/C02 structured branch.
After the edge-retaining score-BSG refinement and the C02
lift-to-shift refinement, write its edge set as the disjoint union
\[
E=\bigsqcup_{a\in\mathcal A}E_a.
\]

For every retained colour \(a\),
\[
|E_a|\ge K^{1-C\varepsilon-o(1)}
\tag{2}
\]
for one absolute structural constant \(C\), and all edges
\[
(s,s')\in E_a
\]
satisfy both
\[
\boxed{\Gamma(s')-\Gamma(s)=v_a}
\tag{3}
\]
and
\[
\boxed{F_{e_0}(s)F_f(s')^{-1}=a.}
\tag{4}
\]

The retained colour set has
\[
|\mathcal A|\ge K^{1-C\varepsilon-o(1)}.
\tag{5}
\]

The two lift-state shores satisfy
\[
\boxed{
|\Gamma_R-\Gamma_L|
\le K^{1+C\varepsilon+o(1)}.
}
\tag{6}
\]

---

## 2. Make every colour class record-disjoint

For one fixed \(a\), all edges have the same nonzero exact score/lift
translation \(v_a\).

Because the exact score map on the strip is injective, the directed
translation graph has in-degree and out-degree at most one.  Hence its
underlying undirected graph is a union of paths (and no characteristic-zero
cycle can occur for a nonzero literal score translation).

Alternating the edges of each path extracts a matching
\[
M_a\subset E_a
\]
with
\[
\boxed{
|M_a|\ge \tfrac12|E_a|
=
K^{1-C\varepsilon-o(1)}.
}
\tag{7}
\]

Every two distinct edges of \(M_a\) use four distinct strip records.
Global strip root privacy therefore upgrades them to four-record
root-private physical configurations.

---

## 3. Pair two edges of one colour

Take
\[
(s,s+v_a),\qquad (t,t+v_a)
\]
in the canonical lift notation, with both edges in \(M_a\).

Define the source-side relative lift direction
\[
d=\Gamma(t)-\Gamma(s).
\]

Because both edges have the same translation \(v_a\),
\[
\Gamma(t+v_a)-\Gamma(s+v_a)=d.
\tag{8}
\]

Thus the four lift states form the exact parallelogram
\[
\Gamma(s),\quad
\Gamma(s)+d,\quad
\Gamma(s)+v_a,\quad
\Gamma(s)+d+v_a.
\tag{9}
\]

Now use the common edge colour (4):
\[
F_{e_0}(s)F_f(s+v_a)^{-1}=a,
\]
\[
F_{e_0}(t)F_f(t+v_a)^{-1}=a.
\]

Divide the two equations in the abelian group \(G_q\):
\[
F_{e_0}(t)F_{e_0}(s)^{-1}
=
F_f(t+v_a)F_f(s+v_a)^{-1}.
\tag{10}
\]

With \(t=s+d\), this is exactly
\[
\boxed{
\partial_dF_{e_0}(s)
=
\partial_dF_f(s+v_a).
}
\tag{11}
\]

The existential shift \(a\) has disappeared.

---

## 4. There are \(K^{3-O(\varepsilon)}\) such physical parallelograms

For each colour \(a\), pairing ordered distinct edges of the matching gives
\[
|M_a|(|M_a|-1)
=
K^{2-O(\varepsilon)-o(1)}
\]
root-private parallelograms.

Summing over the colour set (5),
\[
\boxed{
N_{\square}
\ge
K^{3-O(\varepsilon)-o(1)}.
}
\tag{12}
\]

Every parallelogram satisfies the derivative identity (11).

---

## 5. Pigeonhole one exact nonzero lift direction

The source endpoints of all matching edges lie in the retained left
lift-state set.  Hence every relative direction \(d\) in (9) belongs to
\[
\Gamma_L-\Gamma_L.
\]

By Ruzsa triangle and (6),
\[
\boxed{
|\Gamma_L-\Gamma_L|
\le
K^{1+O(\varepsilon)+o(1)}.
}
\tag{13}
\]

The direction \(d=0\) never occurs in the ordered distinct-edge pairing.

Therefore some nonzero
\[
\boxed{d_*}
\tag{14}
\]
supports
\[
\boxed{
N(d_*)
\ge
K^{2-O(\varepsilon)-o(1)}
}
\tag{15}
\]
of the physical parallelograms from (12).

---

## 6. Many colours, many translated base points

For one fixed colour \(a\), the number of \(d_*\)-parallelograms is at most
\(K\): after the first source record \(s\) is chosen, the record at
\(s+d_*\), when present, is unique, and the target pair is then fixed by
\(v_a\).

Write
\[
q_a(d_*)
=
\#\{
s:
s,s+d_*,s+v_a,s+d_*+v_a
\text{ form a retained }a\text{-square}
\}.
\]

Then
\[
q_a(d_*)\le K,
\qquad
\sum_a q_a(d_*)\ge K^{2-O(\varepsilon)-o(1)}.
\tag{16}
\]

Dyadically pigeonhole \(q_a(d_*)\).  There is a colour family
\[
\mathcal A_*
\]
and a scale \(R\) such that
\[
|\mathcal A_*|\,R
\ge
K^{2-O(\varepsilon)-o(1)},
\]
with
\[
R\le K,\qquad |\mathcal A_*|\le K.
\]

Hence both factors are near-linear:
\[
\boxed{
|\mathcal A_*|
\ge
K^{1-O(\varepsilon)-o(1)},
\qquad
R
\ge
K^{1-O(\varepsilon)-o(1)}.
}
\tag{17}
\]

So every
\[
a\in\mathcal A_*
\]
has
\[
\boxed{
q_a(d_*)
\ge
K^{1-O(\varepsilon)-o(1)}.
}
\tag{18}
\]

Finally, C02's almost-functional lift-to-shift theorem gives
\[
\#\{a:v_a=v\}
\le K^{\varepsilon+o(1)}.
\tag{19}
\]

Therefore the family (17) uses at least
\[
\boxed{
K^{1-O(\varepsilon)-o(1)}
}
\tag{20}
\]
distinct exact translations \(v_a\).

---

## 7. Physical interpretation

We have proved the existence of one fixed nonzero canonical CRT direction
\[
d_*=(\Delta\rho_*,\Delta L_*)
\]
such that, for near-linearly many exact translations \(v\), there is a
near-linear set of base records \(s\) satisfying simultaneously

\[
s,\ s+d_*,\ s+v,\ s+d_*+v
\in\mathcal B,
\tag{21}
\]
and
\[
\boxed{
F_{e_0}(s+d_*)F_{e_0}(s)^{-1}
=
F_f(s+d_*+v)F_f(s+v)^{-1}.
}
\tag{22}
\]

All four records in every retained square are physically root-private.

Equation (22) is not a coboundary identity of the CRT scores.  It is a real
constraint on the cubic one-port label map.  The score/lift parallelogram
(21) merely provides the characteristic-zero sampling grid on which the
constraint repeats.

---

## 8. Why this is sharper than approximate-group classification

The previous P0 asked to classify two simultaneously low-doubling objects:

- the exact CRT lift states;
- the physical shift/label image.

That still admits abstract Latin/progression models.

The present reduction removes the approximate group as an object to be
classified.  A successful proof only needs to understand the repeated
discrete derivative (22).

The remaining theorem can now be stated locally:

> for fixed physical center states \(e_0,f\) and one nonzero exact lift
> direction \(d_*\), the equality
> \[
> \partial_{d_*}F_{e_0}(s)
> =
> \partial_{d_*}F_f(s+v)
> \]
> cannot hold on a \(K^{1-o(1)}\times K^{1-o(1)}\) family of physical
> synchronized-strip pairs \((s,v)\), unless those records lie on a
> bounded-degree characteristic-zero carrier.

Such a carrier is already paid by the existing cross-prime /
Bombieri--Pila ledger.

---

## 9. Exact successor

Do not apply another abstract Freiman theorem.

Write the genuine one-port formulas for
\[
F_e=(\zeta_e,\nu_e)
\]
on two outer records whose canonical exact score/lift states differ by the
fixed nonzero direction \(d_*\).

Then eliminate the two translated target records in (22).

Accept either:

1. the resulting discrete derivative map is nonconstant of bounded degree,
   giving only \(K^{1+o(1)}\) total incidences unless one exact carrier is
   rich;

2. a positive-dimensional identity component exists, in which case classify
   it explicitly and feed it to the paid exact-carrier ledger.

No new Fourier coordinate, selected critical shift, or exact-translation
projector is introduced.

No global STATUS.md / HANDOFF.md edit is made.
