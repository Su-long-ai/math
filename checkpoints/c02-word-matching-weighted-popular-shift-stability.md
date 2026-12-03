# C02 checkpoint — critical matching loss forces the actual two-port word mass onto popular native shifts

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted stability refinement of the additive-energy reduction. Scalar eighth remains OPEN.

The preceding checkpoint
\[
\texttt{c02-word-matching-column-additive-energy-stability.md}
\]
replaced the crude fixed-\(\tau\) matching size \(K\) by the additive energy of the q-column set
\[
J=\{C(R_r):r\in\mathcal B\}.
\]

There is a sharper statement which keeps the **actual two-port outer mass** attached to every center difference instead of discarding it.

For an ordered center pair
\[
e=(r,r')
\]
put
\[
A_e:=|L_e||R_e|,
\tag{1}
\]
and for a native shift
\[
\tau=C_{r'}-C_r
\]
define
\[
m_\tau:=\#\{e:C_{r'}-C_r=\tau\},
\tag{2}
\]
\[
A_\tau:=\sum_{e:C_{r'}-C_r=\tau}A_e.
\tag{3}
\]

Then the genuine word-level joint collision satisfies
\[
\boxed{
\mathcal E_{\tau,H,\nu}^{\rm word}
\ll
M^{o(1)}
K
\sum_\tau m_\tau A_\tau
\,G^{-16}.
}
\tag{4}
\]

The deterministic all-triple bridge gives
\[
\sum_\tau A_\tau
=
\sum_eA_e
\asymp K^4.
\tag{5}
\]

Since \(m_\tau\le K\), the absolute critical scale in (4) is \(K^6G^{-16}\).

Consequently, if the word-level upper is still within subpower of that critical scale, then the actual two-port mass must concentrate on shifts satisfying
\[
m_\tau=K^{1-o(1)}.
\]

More precisely, for every fixed \(\eta>0\), let
\[
T_\eta
=
\{\tau:m_\tau\ge K^{1-\eta}\}.
\tag{6}
\]
If
\[
\sum_\tau m_\tau A_\tau
\ge K^{5-o(1)},
\tag{7}
\]
then
\[
\boxed{
\sum_{\tau\in T_\eta}A_\tau
=
K^{4-o(1)}.
}
\tag{8}
\]

Thus a critical strip cannot hide its large additive energy in shifts which carry negligible word mass.  Almost all two-port outer mass, at exponent scale, lies on polynomial-overlap shifts.

Moreover (8) forces:

\[
\boxed{
|T_\eta|\ge K^{1-o(1)}
}
\tag{9}
\]
and, after discarding a \(K^{-o(1)}\) fraction of the mass,
\[
\boxed{
K^{2-o(1)}
}
\tag{10}
\]
ordered center pairs simultaneously have

- a popular shift
  \[
  m_{\tau(e)}=K^{1-o(1)};
  \]
- near-maximal outer Cartesian size
  \[
  A_e=|L_e||R_e|=K^{2-o(1)},
  \]
  hence
  \[
  |L_e|=|R_e|=K^{1-o(1)}.
  \]

So the exact no-saving survivor is not merely a low-doubling column set.  It is a **dense popular-difference graph whose edges each carry a nearly complete synchronized two-port reservoir**.

This is the correct stability input for any companion-aware inverse.

---

## 1. Exact weighted matching inequality

For each center pair \(e\), the restored all-boundary Young theorem gives
\[
\|\sigma_e\|_2^2
\ll
D\,K\,A_e\,G^{-16},
\qquad
D=M^{o(1)}.
\tag{11}
\]

For fixed \(\tau\),
\[
\Sigma_\tau
=
\sum_{e\in\mathcal M_\tau}\sigma_e,
\qquad
|\mathcal M_\tau|=m_\tau.
\]

Cauchy with the **true** matching size gives
\[
\|\Sigma_\tau\|_2^2
\le
m_\tau
\sum_{e\in\mathcal M_\tau}
\|\sigma_e\|_2^2.
\]
Insert (11):
\[
\boxed{
\|\Sigma_\tau\|_2^2
\ll
D K m_\tau A_\tau G^{-16}.
}
\tag{12}
\]

Summing \(\tau\) proves (4).

The additive-energy checkpoint followed from the crude estimate
\[
A_\tau\le m_\tau K^2.
\]
Equation (4) is strictly stronger and should be kept for all future stability arguments.

---

## 2. Criticality forces weighted popular shifts

Assume (7).  For the complement of \(T_\eta\),
\[
\sum_{\tau\notin T_\eta}
m_\tau A_\tau
\le
K^{1-\eta}
\sum_\tau A_\tau.
\]
By (5),
\[
\sum_{\tau\notin T_\eta}
m_\tau A_\tau
\ll
K^{5-\eta}.
\tag{13}
\]

This is power-smaller than (7).

Hence
\[
\sum_{\tau\in T_\eta}
m_\tau A_\tau
=
K^{5-o(1)}.
\tag{14}
\]

Since \(m_\tau\le K\),
\[
\boxed{
\sum_{\tau\in T_\eta}A_\tau
\ge
K^{4-o(1)}.
}
\tag{15}
\]

Together with (5), this means a full exponent-scale portion of the genuine two-port word reservoir lies on popular center differences.

---

## 3. There are polynomially many popular shifts

For every shift,
\[
A_\tau
=
\sum_{e\in\mathcal M_\tau}A_e
\le
m_\tau K^2
\le
K^3.
\tag{16}
\]

Combine (15) and (16):
\[
|T_\eta|K^3
\ge
K^{4-o(1)}.
\]
Therefore
\[
\boxed{
|T_\eta|
\ge
K^{1-o(1)}.
}
\tag{17}
\]

Because \(\eta>0\) was arbitrary fixed, a diagonal choice yields a set
\[
T
\]
with
\[
|T|=K^{1-o(1)}
\]
and
\[
m_\tau=K^{1-o(1)}
\quad(\tau\in T)
\tag{18}
\]
at the exponent level relevant to the scalar fixed-power problem.

This recovers the BSG/high-additive-energy conclusion, but now the same shifts are certified to carry the actual two-port mass.

---

## 4. The popular-shift graph carries almost all outer mass

Let
\[
\mathcal G_T
=
\{e=(r,r'):\tau(e)\in T\}.
\]

From (15),
\[
\sum_{e\in\mathcal G_T}A_e
=
K^{4-o(1)}.
\tag{19}
\]

There are at most \(K^2\) ordered center pairs and every
\[
A_e\le K^2.
\]

Fix any \(\eta>0\).  Edges with
\[
A_e<K^{2-\eta}
\]
contribute at most
\[
K^2\cdot K^{2-\eta}
=
K^{4-\eta},
\]
which is power-smaller than (19).

Hence the subfamily
\[
\mathcal G_T^{\rm dense}
=
\{e\in\mathcal G_T:A_e\ge K^{2-\eta}\}
\]
still carries
\[
K^{4-o(1)}
\]
outer mass.

In particular
\[
|\mathcal G_T^{\rm dense}|
\ge
K^{2-o(1)}.
\tag{20}
\]

For every such edge,
\[
|L_e||R_e|
\ge K^{2-\eta},
\]
while each factor is at most \(K\).  Thus
\[
\boxed{
|L_e|,
|R_e|
\ge
K^{1-\eta}.
}
\tag{21}
\]

Again a diagonal choice gives the exponent-level form
\[
|L_e|=|R_e|=K^{1-o(1)}
\]
on \(K^{2-o(1)}\) center pairs.

---

## 5. Dense graph regularization

The graph \(\mathcal G_T^{\rm dense}\) has

- \(K\) vertices;
- \(K^{2-o(1)}\) directed edges;
- every edge difference belongs to a set \(T\) of size \(K^{1-o(1)}\);
- every edge carries \(K^{2-o(1)}\) outer pairs.

By the standard iterative deletion of vertices of degree below
\[
K^{1-o(1)},
\]
one obtains a vertex subset
\[
J_{\rm reg}\subset J,
\qquad
|J_{\rm reg}|=K^{1-o(1)},
\tag{22}
\]
on which every surviving vertex has
\[
K^{1-o(1)}
\]
incoming and outgoing popular-difference neighbors.

The associated physical leaves inherit the same exact level \(h\), fixed p-row pair, and root privacy.

Thus any future inverse may assume a **regular dense synchronized center graph**, not merely one exceptional popular shift.

---

## 6. Why this is stronger than bare BSG but still not an exact-score AP

Bare additive energy only gives a low-doubling subset of native q-column residues.

The weighted theorem additionally says the same center differences carry essentially all of the actual two-port outer compatibility mass.

This is useful because the remaining strictness problem lives in the word reservoir, not only in the set \(J\).

Nevertheless the exact integer score on a fixed p-row still has the form
\[
s_{i,j}=a_i+b_j+pq\,L_{ij}.
\tag{23}
\]

On a same-exact-\(h\) strip,
\[
L_{ij}-L_{i'j}
\]
is constant in \(j\), but the common horizontal carry profile
\[
j\mapsto L_{ij}
\]
may vary.

Therefore even a dense popular-difference graph in \(J\) does not by itself produce a true integer arithmetic progression of the scores \(s_{i,j}\).

The existing B06 / carry-translation AP theorems still require an additional exact-carry bridge.

---

## 7. Updated successor

A no-saving strip may now be regularized so that

\[
\boxed{
\begin{array}{l}
|J_{\rm reg}|=K^{1-o(1)},\\
\text{each center has }K^{1-o(1)}\text{ popular-shift center partners},\\
\text{each such center pair has }|L_e|=|R_e|=K^{1-o(1)}.
\end{array}
}
\tag{24}
\]

The next theorem should use the exact companions/carries on this dense four-way incidence, not another modular fibre:

1. show the common carry graph \(j\mapsto L_{ij}\) is structured on a \(K^{1-o(1)}\) subcore, producing a true exact-score carrier;
2. or show a wild carry graph makes the genuine word distributions \(\sigma_e\) decorrelate across the popular-difference graph, beating matching Cauchy;
3. or lift a power-rich subset of the regular dense graph to one characteristic-zero bounded-degree carrier and pay it by cross-prime incidence.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
