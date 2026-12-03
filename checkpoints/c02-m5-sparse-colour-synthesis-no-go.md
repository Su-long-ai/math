# C02 checkpoint — sparse fixed-V2 slices and even a Sidon return palette do not control coherent colour synthesis

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED abstract normalization no-go for summing the generic fixed-state block Schur estimates over the structural \(m=5\) return colour. This is not a physical cubic counterexample. Scalar eighth remains OPEN.

C02 now proves that, on the generic shortest-path locus, every fixed full
state
\[
T=(V_1,\Theta_{\rm B09},V_2)
\]
gives a subpower-codegree relation between complementary two-edge blocks.

C01 also proves that inside a weighted fixed-order return fan one may thin
the \(V_2\) colours to a \(B_h\) set while preserving a quantified fraction
of the physical \(\ell^2\)-mass.

It is tempting to combine these two facts by summing the fixed-\(V_2\)
Schur estimates over the \(B_h\) colour set.

That is invalid without an additional physical synthesis theorem.

There is an exact finite model in which:

1. every fixed colour slice is a **perfect matching**, hence has row and
   column degree \(1\);
2. the set of colour values is already a directed-Sidon / \(B_h\) set;
3. the colour-retained operator has norm \(1\);
4. after forgetting the colour, the physical operator is the all-ones
   matrix and has norm \(N\).

Thus:

\[
\boxed{
\text{fixed-state sparse slices}
+
\text{Sidon return colours}
\not\Longrightarrow
\text{small coherent synthesis}.
}
\]

The missing map is exactly the synthesis which forgets \(V_2\).  Its Hilbert
copy norm can be \(\sqrt N\), and after the matching slices align, the final
operator norm can be \(N\).

Therefore \(V_2\) still cannot be treated as a free direct-sum coordinate.
A successful m=5 closure must use a relation between the return colour and
some already-physical signed/spectral coordinate, or prove a physical bound
on how many \(V_2\) colours can pass through one source/target block.

---

## 1. Choose an arbitrary Sidon colour palette

Fix \(N\ge2\).

Choose a prime \(p\) much larger than \(N^3\), and put
\[
B=2N+1.
\]

For
\[
c=0,\ldots,N-1
\]
define
\[
\boxed{
a_c=c+Bc^2\pmod p.
}
\tag{1}
\]

Exactly as in the earlier directed-Golomb-ruler construction, the integer
differences
\[
a_d-a_c
\]
are all distinct for ordered pairs \(c\ne d\) before reduction modulo \(p\);
the height is \(O(N^3)\), so the same remains true modulo our chosen prime.

Hence
\[
\boxed{
A=\{a_0,\ldots,a_{N-1}\}
}
\tag{2}
\]
is a directed-Sidon set in \(\mathbf F_p\).

More generally one may replace it by any prescribed \(B_h\) set of \(N\)
values.  The graph construction below does not use arithmetic relations
between the labels.

---

## 2. 1-factorize the complete bipartite graph

Let the left and right physical block sets both be
\[
L=R=\mathbf Z/N\mathbf Z.
\]

For every colour index
\[
c\in\mathbf Z/N\mathbf Z
\]
define the slice
\[
\boxed{
M_c(i,j)
=
1_{\{j-i=c\pmod N\}}.
}
\tag{3}
\]

For fixed \(c\), every left vertex \(i\) has exactly one right neighbour
\[
j=i+c,
\]
and every right vertex has exactly one left neighbour.

Thus each \(M_c\) is a permutation matrix:
\[
\boxed{
\|M_c\|_{2\to2}=1,
\qquad
\Delta_{\rm row}(M_c)=
\Delta_{\rm col}(M_c)=1.
}
\tag{4}
\]

Attach the physical return value
\[
V_2=a_c
\]
to the whole slice.

So the fixed-\(V_2\) compatibility relation is **stronger** than C02's
subpower-codegree theorem: it is exactly degree one.

---

## 3. The colours are already Sidon

The \(N\) slice labels are the values (2).

Therefore no weighted \(B_2\) thinning is needed at all:
\[
\boxed{
\{V_2(M_c)\}_{c=0}^{N-1}
\text{ is already directed-Sidon}.
}
\tag{5}
\]

Any theorem which only uses:

- the cardinality of the return palette;
- fixed-colour block codegree;
- Sidon/\(B_h\) uniqueness of additive colour relations

must therefore accept this model.

---

## 4. Forgetting V2 recovers the all-ones matrix

Sum the physical slices coherently:
\[
M
=
\sum_{c=0}^{N-1}M_c.
\tag{6}
\]

For every ordered pair
\[
(i,j)\in L\times R
\]
there is exactly one colour
\[
c=j-i.
\]

Hence
\[
\boxed{
M(i,j)=1
\quad\text{for every }i,j.
}
\tag{7}
\]

So
\[
M=J_N,
\]
the \(N\times N\) all-ones matrix.

Its operator norm is
\[
\boxed{
\|M\|_{2\to2}=N.
}
\tag{8}
\]

Thus \(N\) individually norm-one matching slices can align perfectly after
their structural colour is forgotten.

---

## 5. The exact colour-synthesis copy norm

Let
\[
\mathcal H_{\rm col}
=
\ell^2(R\times A)
\]
be the Hilbert space in which the return colour is retained, and let
\[
\mathcal H_R=\ell^2(R).
\]

Define the synthesis map
\[
S:\mathcal H_{\rm col}\to\mathcal H_R
\]
by
\[
(Sf)(j)
=
\sum_{c} f(j,a_c).
\tag{9}
\]

Then
\[
SS^*=N I_R,
\]
so
\[
\boxed{
\|S\|=\sqrt N.
}
\tag{10}
\]

This is the exact Hilbert penalty for forgetting the colour.

The coloured block operator
\[
\widetilde M:
\ell^2(L)\to\ell^2(R\times A),
\qquad
(\widetilde Mf)(j,a_c)
=
(M_cf)(j),
\]
satisfies
\[
\|\widetilde M\|=\sqrt N
\]
because the \(N\) matching outputs are orthogonal in the colour coordinate.

The physical uncoloured operator is
\[
M=S\widetilde M,
\]
and
\[
\|S\|\,\|\widetilde M\|
=N,
\]
exactly matching (8).

So the loss is not an artefact of triangle inequality.  It is the true norm
of the colour-forgetting map.

---

## 6. Weighted variants

Give each colour slice a scalar amplitude \(\lambda_c\ge0\):
\[
M_\lambda
=
\sum_c\lambda_c M_c.
\]

The colour-retained operator has squared norm controlled by
\[
\sum_c\lambda_c^2,
\]
while the synthesis map can still align the slices.

For equal amplitudes
\[
\lambda_c=1,
\]
the maximal loss (8) is attained.

For arbitrary irregular physical masses, no purely combinatorial
\(B_h\)-partition theorem removes this synthesis norm unless it also proves
that the high-mass colour slices cannot align on the same physical
source/target vectors.

Thus C01's weighted \(B_h\) extraction is a correct mass-preservation
statement, but it is not by itself an operator-placement theorem.

---

## 7. Interface with the current m=5 theorem

C02's generic fixed-state theorem says that for one fixed
\[
T=(V_1,\Theta,V_2)
\]
the complementary block graph has subpower degree.

The present model strengthens that hypothesis to degree one and still
allows full coherent synthesis after \(V_2\) is forgotten.

Therefore the next m=5 theorem cannot merely prove a better fixed-state
fibre.

Likewise the current return-Sidon/\(B_h\) colour structure cannot be counted
as a new orthogonal decomposition.

The exact missing input must constrain **cross-colour alignment**.

Natural physical candidates are:

1. an already-existing native/B09 character whose value changes with the
   \(V_2\) slice in a nonseparable way;
2. a source/target block load theorem saying one physical block participates
   in only \(M^{o(1)}\) structural \(V_2\) colours;
3. a full-arm determinant/turn identity coupling two different colour
   slices;
4. a genuine higher-order scalar trace whose physical equality conditions
   already contain the required \(V_2\)-sum relation.

Without one of these, the colour-forgetting norm (10) is unavoidable.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
